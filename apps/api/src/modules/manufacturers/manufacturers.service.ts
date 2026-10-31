import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import {
  ManufacturerApplication,
  ManufacturerApplicationDocument,
  ManufacturerApplicationStatus,
  OnboardingDocumentStatus,
  OnboardingDocumentType,
  OrgRole,
  OrganizationStatus,
  PlatformRole,
  Prisma,
  SellerRegistrationRole,
  UserStatus,
} from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import { normalizePhone } from '../auth/identity.util';
import {
  CreateManufacturerApplicationDto,
  OnboardingDocumentDto,
  RespondToCorrectionsDto,
  TrackManufacturerApplicationDto,
  WithdrawManufacturerApplicationDto,
} from './dto/create-manufacturers.dto';
import {
  ManufacturerApplicationQueryDto,
  UpdateManufacturerApplicationStatusDto,
  UpdateOnboardingDocumentDto,
} from './dto/admin-manufacturer-application.dto';

const S = ManufacturerApplicationStatus;

/** Documents that must be present before an application can be submitted. */
export const REQUIRED_ONBOARDING_DOCUMENTS: OnboardingDocumentType[] = [
  OnboardingDocumentType.PAN_CARD,
  OnboardingDocumentType.FACILITY_ADDRESS_PROOF,
];

export const ONBOARDING_DOCUMENT_LABELS: Record<OnboardingDocumentType, string> = {
  PAN_CARD: 'PAN card',
  GST_CERTIFICATE: 'GST certificate',
  MANUFACTURING_LICENCE: 'Manufacturing licence',
  LOAN_LICENCE: 'Loan licence',
  FACILITY_ADDRESS_PROOF: 'Facility address proof',
  GMP_CERTIFICATE: 'GMP certificate',
  OTHER: 'Other document',
};

export const APPLICATION_STATUS_LABELS: Record<ManufacturerApplicationStatus, string> = {
  SUBMITTED: 'Submitted',
  UNDER_REVIEW: 'Under review',
  CORRECTIONS_REQUESTED: 'Corrections requested',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  WITHDRAWN: 'Withdrawn',
};

/** Allowed admin transitions. Applicant-driven transitions (respond, withdraw) are handled separately. */
const ADMIN_TRANSITIONS: Record<ManufacturerApplicationStatus, ManufacturerApplicationStatus[]> = {
  SUBMITTED: [S.UNDER_REVIEW, S.CORRECTIONS_REQUESTED, S.APPROVED, S.REJECTED],
  UNDER_REVIEW: [S.CORRECTIONS_REQUESTED, S.APPROVED, S.REJECTED],
  CORRECTIONS_REQUESTED: [S.UNDER_REVIEW, S.REJECTED],
  APPROVED: [],
  REJECTED: [],
  WITHDRAWN: [],
};

const ACTIVE_STATUSES: ManufacturerApplicationStatus[] = [
  S.SUBMITTED,
  S.UNDER_REVIEW,
  S.CORRECTIONS_REQUESTED,
];

type ApplicationWithDocs = ManufacturerApplication & {
  documents: ManufacturerApplicationDocument[];
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

@Injectable()
export class ManufacturersService {
  private readonly logger = new Logger(ManufacturersService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  // ==========================================================================
  // PUBLIC: Verified seller directory
  // ==========================================================================

  async findAll() {
    const apps = await this.prisma.manufacturerApplication.findMany({
      where: { status: S.APPROVED, organizationId: { not: null } },
      orderBy: { reviewedAt: 'desc' },
      take: 100,
      include: {
        organization: {
          select: { tradeName: true, city: true, state: true, verificationLevel: true, isVerified: true },
        },
      },
    });

    return apps.map((a) => ({
      organizationId: a.organizationId,
      name: a.organization?.tradeName || a.tradeName || a.legalName,
      role: a.registrationRole,
      city: a.organization?.city || a.city,
      state: a.organization?.state || a.state,
      verificationLevel: a.organization?.verificationLevel ?? a.verificationLevel,
      isVerified: a.organization?.isVerified ?? false,
      certifications: a.certifications,
      productCategories: a.productCategories,
    }));
  }

  // ==========================================================================
  // PUBLIC: Registration wizard submission
  // ==========================================================================

  async createApplication(dto: CreateManufacturerApplicationDto) {
    this.assertRequiredDocuments(dto.documents);

    const existingOrg = await this.prisma.organization.findUnique({
      where: { panNumber: dto.panNumber },
      select: { id: true },
    });
    if (existingOrg) {
      throw new ConflictException(
        'A business with this PAN is already registered on AyurSetu. Log in with the registered account or contact support.',
      );
    }

    const activeForPan = await this.prisma.manufacturerApplication.findFirst({
      where: { panNumber: dto.panNumber, status: { in: ACTIVE_STATUSES } },
      select: { id: true },
    });
    if (activeForPan) {
      throw new ConflictException(
        'An application for this PAN is already in progress. Track it with the reference number sent to the registered email.',
      );
    }

    const applicantUserId = await this.resolveApplicantUser(dto);
    const referenceNumber = await this.generateReferenceNumber();

    const application = await this.prisma.manufacturerApplication.create({
      data: {
        referenceNumber,
        registrationRole: dto.registrationRole,
        sellerPlan: dto.sellerPlan,
        applicantUserId,
        fullName: dto.fullName,
        email: dto.email,
        mobile: dto.mobile,
        legalName: dto.legalName,
        tradeName: dto.tradeName || null,
        constitution: dto.constitution,
        panNumber: dto.panNumber,
        gstin: dto.gstin || null,
        registeredAddress: dto.registeredAddress,
        city: dto.city || null,
        state: dto.state,
        postalCode: dto.postalCode || null,
        contactPerson: dto.contactPerson,
        authorisedRepresentative: dto.authorisedRepresentative,
        facilityAddress: dto.facilityAddress,
        licenceType: dto.licenceType,
        licenceNumber: dto.licenceNumber || null,
        issuingAuthority: dto.issuingAuthority || null,
        licenceValidUntil: dto.licenceValidUntil ? new Date(dto.licenceValidUntil) : null,
        certifications: dto.certifications || [],
        productCategories: dto.productCategories || [],
        needsLicensingSupport: dto.needsLicensingSupport ?? dto.licenceType === 'NOT_LICENSED',
        documents: { create: this.buildDocumentRows(dto.documents, []) },
        events: {
          create: {
            action: 'APPLICATION_SUBMITTED',
            toStatus: S.SUBMITTED,
            note: `Registration submitted with ${dto.documents.length} document(s).`,
            actorId: applicantUserId,
            actorLabel: dto.fullName,
          },
        },
      },
    });

    return {
      success: true,
      referenceNumber: application.referenceNumber,
      status: application.status,
      submittedAt: application.submittedAt,
      message:
        'Application submitted. Our team will review your business and documents within 2–3 working days and notify you by email and SMS if anything needs correcting.',
    };
  }

  // ==========================================================================
  // PUBLIC: Application tracking & applicant actions
  // ==========================================================================

  async trackApplication(dto: TrackManufacturerApplicationDto) {
    const application = await this.findForApplicant(dto.reference, dto.contact);
    return this.toTrackingView(application);
  }

  async respondToCorrections(dto: RespondToCorrectionsDto) {
    const application = await this.findForApplicant(dto.reference, dto.contact);

    if (application.status !== S.CORRECTIONS_REQUESTED) {
      throw new BadRequestException('This application is not awaiting corrections.');
    }

    await this.prisma.$transaction(async (tx) => {
      if (dto.documents?.length) {
        await tx.manufacturerApplicationDocument.createMany({
          data: this.buildDocumentRows(dto.documents, application.documents).map((d) => ({
            ...d,
            applicationId: application.id,
          })),
        });
      }

      await tx.manufacturerApplication.update({
        where: { id: application.id },
        data: { status: S.UNDER_REVIEW, correctionsRequested: null },
      });

      await tx.manufacturerApplicationEvent.create({
        data: {
          applicationId: application.id,
          action: 'CORRECTIONS_SUBMITTED',
          fromStatus: S.CORRECTIONS_REQUESTED,
          toStatus: S.UNDER_REVIEW,
          note: dto.message,
          actorId: application.applicantUserId,
          actorLabel: application.fullName,
        },
      });
    });

    return this.toTrackingView(await this.loadApplication(application.id));
  }

  async withdrawApplication(dto: WithdrawManufacturerApplicationDto) {
    const application = await this.findForApplicant(dto.reference, dto.contact);

    if (!ACTIVE_STATUSES.includes(application.status)) {
      throw new BadRequestException(
        `An application that is ${APPLICATION_STATUS_LABELS[application.status].toLowerCase()} cannot be withdrawn.`,
      );
    }

    await this.prisma.$transaction([
      this.prisma.manufacturerApplication.update({
        where: { id: application.id },
        data: { status: S.WITHDRAWN },
      }),
      this.prisma.manufacturerApplicationEvent.create({
        data: {
          applicationId: application.id,
          action: 'APPLICATION_WITHDRAWN',
          fromStatus: application.status,
          toStatus: S.WITHDRAWN,
          note: dto.reason || 'Withdrawn by applicant.',
          actorId: application.applicantUserId,
          actorLabel: application.fullName,
        },
      }),
    ]);

    return this.toTrackingView(await this.loadApplication(application.id));
  }

  // ==========================================================================
  // ADMIN: Verification queue
  // ==========================================================================

  async findAllAdmin(query: ManufacturerApplicationQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;

    const where: Prisma.ManufacturerApplicationWhereInput = {};
    if (query.status) where.status = query.status;
    if (query.role) where.registrationRole = query.role;
    if (query.q) {
      const q = query.q;
      where.OR = [
        { referenceNumber: { contains: q, mode: 'insensitive' } },
        { legalName: { contains: q, mode: 'insensitive' } },
        { tradeName: { contains: q, mode: 'insensitive' } },
        { panNumber: { contains: q, mode: 'insensitive' } },
        { email: { contains: q, mode: 'insensitive' } },
        { licenceNumber: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [total, rows, grouped] = await Promise.all([
      this.prisma.manufacturerApplication.count({ where }),
      this.prisma.manufacturerApplication.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { submittedAt: 'desc' },
        include: { documents: { select: { documentType: true, status: true } } },
      }),
      this.prisma.manufacturerApplication.groupBy({ by: ['status'], _count: { status: true } }),
    ]);

    const countsMap = grouped.reduce(
      (acc, g) => ({ ...acc, [g.status]: g._count.status }),
      {} as Record<string, number>,
    );

    const counts = {
      all: Object.values(countsMap).reduce((a, b) => a + b, 0),
      submitted: countsMap[S.SUBMITTED] || 0,
      underReview: countsMap[S.UNDER_REVIEW] || 0,
      correctionsRequested: countsMap[S.CORRECTIONS_REQUESTED] || 0,
      approved: countsMap[S.APPROVED] || 0,
      rejected: countsMap[S.REJECTED] || 0,
      withdrawn: countsMap[S.WITHDRAWN] || 0,
    };

    const items = rows.map((a) => ({
      id: a.id,
      referenceNumber: a.referenceNumber,
      legalName: a.legalName,
      tradeName: a.tradeName,
      registrationRole: a.registrationRole,
      sellerPlan: a.sellerPlan,
      status: a.status,
      verificationLevel: a.verificationLevel,
      panNumber: a.panNumber,
      state: a.state,
      licenceType: a.licenceType,
      licenceNumber: a.licenceNumber,
      needsLicensingSupport: a.needsLicensingSupport,
      documentsTotal: a.documents.length,
      documentsVerified: a.documents.filter((d) => d.status === OnboardingDocumentStatus.VERIFIED).length,
      documentsRejected: a.documents.filter((d) => d.status === OnboardingDocumentStatus.REJECTED).length,
      submittedAt: a.submittedAt.toISOString(),
      updatedAt: a.updatedAt.toISOString(),
    }));

    return {
      items,
      counts,
      meta: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  }

  async findOneAdmin(id: string) {
    const application = await this.prisma.manufacturerApplication.findFirst({
      where: UUID_REGEX.test(id) ? { id } : { referenceNumber: id.toUpperCase() },
      include: {
        documents: { orderBy: [{ documentType: 'asc' }, { version: 'desc' }] },
        events: { orderBy: { createdAt: 'desc' } },
        applicant: { select: { id: true, email: true, firstName: true, lastName: true, status: true } },
        reviewedBy: { select: { firstName: true, lastName: true, email: true } },
        organization: { select: { id: true, tradeName: true, status: true, verificationLevel: true } },
      },
    });

    if (!application) {
      throw new NotFoundException(`Manufacturer application '${id}' not found`);
    }

    return {
      ...application,
      statusLabel: APPLICATION_STATUS_LABELS[application.status],
      allowedTransitions: ADMIN_TRANSITIONS[application.status],
      missingRequiredDocuments: this.missingRequiredDocuments(application.documents),
      documents: application.documents.map((d) => ({
        ...d,
        label: ONBOARDING_DOCUMENT_LABELS[d.documentType],
      })),
    };
  }

  async updateStatusAdmin(id: string, dto: UpdateManufacturerApplicationStatusDto, actorUserId?: string) {
    const application = await this.loadApplication(id);
    const from = application.status;
    const to = dto.status;

    if (!ADMIN_TRANSITIONS[from].includes(to)) {
      throw new BadRequestException(
        `Cannot move an application from ${APPLICATION_STATUS_LABELS[from]} to ${APPLICATION_STATUS_LABELS[to]}.`,
      );
    }

    if ((to === S.CORRECTIONS_REQUESTED || to === S.REJECTED) && !dto.message) {
      throw new BadRequestException('A message to the applicant is required for corrections or rejection.');
    }

    const reviewer = await this.resolveReviewer(actorUserId);
    const now = new Date();
    let organizationId: string | null = application.organizationId;

    await this.prisma.$transaction(async (tx) => {
      const data: Prisma.ManufacturerApplicationUpdateInput = {
        status: to,
        reviewedAt: now,
        reviewedBy: reviewer ? { connect: { id: reviewer.id } } : undefined,
        reviewerNotes: dto.internalNotes ?? application.reviewerNotes,
      };

      if (to === S.CORRECTIONS_REQUESTED) data.correctionsRequested = dto.message;
      if (to === S.REJECTED) data.rejectionReason = dto.message;

      if (to === S.APPROVED) {
        const panTaken = await tx.organization.findUnique({
          where: { panNumber: application.panNumber },
          select: { id: true },
        });
        if (panTaken) {
          throw new ConflictException('An organization with this PAN already exists.');
        }

        const level = this.computeVerificationLevel(S.APPROVED, application.documents);
        const org = await tx.organization.create({
          data: {
            legalName: application.legalName,
            tradeName: application.tradeName || application.legalName,
            constitution: application.constitution,
            panNumber: application.panNumber,
            gstin: application.gstin,
            ayushLicenseNo: application.licenceNumber,
            licenseValidUntil: application.licenceValidUntil,
            addressLine1: application.registeredAddress.slice(0, 255),
            city: application.city,
            state: application.state,
            postalCode: application.postalCode,
            verificationLevel: level,
            isVerified: true,
            status: OrganizationStatus.ACTIVE,
          },
        });
        organizationId = org.id;

        if (application.applicantUserId) {
          await tx.organizationMember.create({
            data: { userId: application.applicantUserId, organizationId: org.id, role: OrgRole.ORG_OWNER },
          });
          await tx.user.update({
            where: { id: application.applicantUserId },
            data: { status: UserStatus.ACTIVE },
          });
        }

        data.organization = { connect: { id: org.id } };
        data.verificationLevel = level;
        data.correctionsRequested = null;
      }

      await tx.manufacturerApplication.update({ where: { id: application.id }, data });

      await tx.manufacturerApplicationEvent.create({
        data: {
          applicationId: application.id,
          action: `STATUS_CHANGED_TO_${to}`,
          fromStatus: from,
          toStatus: to,
          note: dto.message || this.defaultStatusNote(to),
          actorId: reviewer?.id,
          actorLabel: 'AyurSetu verification team',
        },
      });

      if (dto.internalNotes) {
        await tx.manufacturerApplicationEvent.create({
          data: {
            applicationId: application.id,
            action: 'INTERNAL_NOTE',
            note: dto.internalNotes,
            actorId: reviewer?.id,
            actorLabel: reviewer ? `${reviewer.firstName} ${reviewer.lastName}` : 'Reviewer',
            isPublic: false,
          },
        });
      }
    });

    await this.recordAudit(reviewer?.id, organizationId, `MANUFACTURER_APPLICATION_${to}`, application.id, {
      status: from,
    }, { status: to, organizationId });

    return this.findOneAdmin(application.id);
  }

  async updateDocumentAdmin(
    id: string,
    documentId: string,
    dto: UpdateOnboardingDocumentDto,
    actorUserId?: string,
  ) {
    const application = await this.loadApplication(id);
    const document = application.documents.find((d) => d.id === documentId);
    if (!document) {
      throw new NotFoundException(`Document '${documentId}' not found on this application`);
    }

    if (dto.status === OnboardingDocumentStatus.REJECTED && !dto.rejectionReason) {
      throw new BadRequestException('A rejection reason is required when rejecting a document.');
    }

    const reviewer = await this.resolveReviewer(actorUserId);
    const label = ONBOARDING_DOCUMENT_LABELS[document.documentType];

    const updatedDocs = application.documents.map((d) =>
      d.id === documentId ? { ...d, status: dto.status } : d,
    );
    const level = this.computeVerificationLevel(application.status, updatedDocs);

    await this.prisma.$transaction(async (tx) => {
      await tx.manufacturerApplicationDocument.update({
        where: { id: documentId },
        data: {
          status: dto.status,
          rejectionReason: dto.status === OnboardingDocumentStatus.REJECTED ? dto.rejectionReason : null,
          reviewedAt: new Date(),
        },
      });

      await tx.manufacturerApplication.update({
        where: { id: application.id },
        data: { verificationLevel: level },
      });

      if (application.organizationId) {
        await tx.organization.update({
          where: { id: application.organizationId },
          data: { verificationLevel: level },
        });
      }

      await tx.manufacturerApplicationEvent.create({
        data: {
          applicationId: application.id,
          action: `DOCUMENT_${dto.status}`,
          note:
            dto.status === OnboardingDocumentStatus.REJECTED
              ? `${label} (${document.fileName}) rejected: ${dto.rejectionReason}`
              : `${label} (${document.fileName}) marked ${dto.status.toLowerCase()}.`,
          actorId: reviewer?.id,
          actorLabel: 'AyurSetu verification team',
        },
      });
    });

    return this.findOneAdmin(application.id);
  }

  // ==========================================================================
  // Helpers
  // ==========================================================================

  private async loadApplication(idOrReference: string): Promise<ApplicationWithDocs> {
    const application = await this.prisma.manufacturerApplication.findFirst({
      where: UUID_REGEX.test(idOrReference)
        ? { id: idOrReference }
        : { referenceNumber: idOrReference.toUpperCase() },
      include: { documents: { orderBy: [{ documentType: 'asc' }, { version: 'desc' }] } },
    });
    if (!application) {
      throw new NotFoundException(`Manufacturer application '${idOrReference}' not found`);
    }
    return application;
  }

  /**
   * Looks up an application for the applicant, verifying the registered email or mobile.
   * Mismatches return the same 404 as unknown references to avoid leaking which references exist.
   */
  private async findForApplicant(reference: string, contact: string): Promise<ApplicationWithDocs> {
    const notFound = new NotFoundException(
      'No application matches that reference and contact. Check the reference number and the email or mobile used to register.',
    );

    const application = await this.prisma.manufacturerApplication.findUnique({
      where: { referenceNumber: reference.toUpperCase() },
      include: { documents: { orderBy: [{ documentType: 'asc' }, { version: 'desc' }] } },
    });
    if (!application) throw notFound;

    const c = contact.trim().toLowerCase();
    const emailMatches = c.includes('@') && c === application.email.toLowerCase();
    const digits = (v: string) => v.replace(/\D/g, '').slice(-10);
    const mobileMatches = !c.includes('@') && digits(c).length === 10 && digits(c) === digits(application.mobile);

    if (!emailMatches && !mobileMatches) throw notFound;
    return application;
  }

  private async toTrackingView(application: ApplicationWithDocs) {
    const events = await this.prisma.manufacturerApplicationEvent.findMany({
      where: { applicationId: application.id, isPublic: true },
      orderBy: { createdAt: 'desc' },
      take: 50,
      select: { action: true, toStatus: true, note: true, actorLabel: true, createdAt: true },
    });

    const latestDocs = this.latestDocumentPerType(application.documents);
    const missing = this.missingRequiredDocuments(application.documents);
    const level = application.verificationLevel;
    const status = application.status;

    const stageOrder: ManufacturerApplicationStatus[] = [S.SUBMITTED, S.UNDER_REVIEW, S.APPROVED];
    const stageIndex =
      status === S.CORRECTIONS_REQUESTED ? 1 : status === S.REJECTED || status === S.WITHDRAWN ? -1 : stageOrder.indexOf(status);

    return {
      referenceNumber: application.referenceNumber,
      status,
      statusLabel: APPLICATION_STATUS_LABELS[status],
      registrationRole: application.registrationRole,
      sellerPlan: application.sellerPlan,
      businessName: application.tradeName || application.legalName,
      legalName: application.legalName,
      state: application.state,
      licenceType: application.licenceType,
      needsLicensingSupport: application.needsLicensingSupport,
      submittedAt: application.submittedAt,
      updatedAt: application.updatedAt,
      reviewedAt: application.reviewedAt,
      verificationLevel: level,
      verificationLevels: [
        { level: 1, title: 'Account', state: 'done' },
        { level: 2, title: 'Business', state: level >= 2 ? 'done' : ACTIVE_STATUSES.includes(status) ? 'current' : 'pending' },
        { level: 3, title: 'Documents', state: level >= 3 ? 'done' : level === 2 ? 'current' : 'pending' },
        { level: 4, title: 'Product', state: 'per-product' },
      ],
      stages: [
        { key: 'SUBMITTED', title: 'Application submitted', done: true, current: stageIndex === 0 },
        {
          key: 'UNDER_REVIEW',
          title: status === S.CORRECTIONS_REQUESTED ? 'Corrections requested' : 'Business & document review',
          done: stageIndex > 1,
          current: stageIndex === 1,
        },
        {
          key: 'APPROVED',
          title: status === S.REJECTED ? 'Rejected' : status === S.WITHDRAWN ? 'Withdrawn' : 'Approved · dashboard live',
          done: stageIndex === 2,
          current: false,
          failed: stageIndex === -1,
        },
      ],
      nextAction: this.nextActionFor(status, missing.length > 0),
      responsibleParty:
        status === S.CORRECTIONS_REQUESTED ? 'You (applicant)' : ACTIVE_STATUSES.includes(status) ? 'AyurSetu verification team' : '—',
      correctionsRequested: status === S.CORRECTIONS_REQUESTED ? application.correctionsRequested : null,
      rejectionReason: status === S.REJECTED ? application.rejectionReason : null,
      documents: latestDocs.map((d) => ({
        id: d.id,
        documentType: d.documentType,
        label: ONBOARDING_DOCUMENT_LABELS[d.documentType],
        fileName: d.fileName,
        version: d.version,
        status: d.status,
        rejectionReason: d.rejectionReason,
        uploadedAt: d.uploadedAt,
      })),
      missingRequiredDocuments: missing.map((t) => ONBOARDING_DOCUMENT_LABELS[t]),
      events,
      canRespond: status === S.CORRECTIONS_REQUESTED,
      canWithdraw: ACTIVE_STATUSES.includes(status),
    };
  }

  private nextActionFor(status: ManufacturerApplicationStatus, missingDocs: boolean): string {
    switch (status) {
      case S.SUBMITTED:
        return 'Your application is queued for review. Verification usually takes 2–3 working days.';
      case S.UNDER_REVIEW:
        return missingDocs
          ? 'A reviewer is checking your details. Some required documents are still missing.'
          : 'A reviewer is checking your business details and documents.';
      case S.CORRECTIONS_REQUESTED:
        return 'Review the requested corrections below, then submit your response and any replacement documents.';
      case S.APPROVED:
        return 'Your seller account is live. Log in to add products, apply for licensing services and manage orders.';
      case S.REJECTED:
        return 'This application was not approved. Contact support if you would like to discuss the decision or re-apply.';
      case S.WITHDRAWN:
        return 'This application was withdrawn. You can start a new registration at any time.';
    }
  }

  private defaultStatusNote(status: ManufacturerApplicationStatus): string {
    switch (status) {
      case S.UNDER_REVIEW:
        return 'A reviewer has started checking your application.';
      case S.APPROVED:
        return 'Business verified. Your seller dashboard is now live.';
      default:
        return `Status changed to ${APPLICATION_STATUS_LABELS[status]}.`;
    }
  }

  /**
   * Level 1: account created. Level 2: business verified (application approved).
   * Level 3: every required document verified. Level 4 is granted per product, never at onboarding.
   */
  private computeVerificationLevel(
    status: ManufacturerApplicationStatus,
    documents: Pick<ManufacturerApplicationDocument, 'documentType' | 'status' | 'version' | 'id' | 'uploadedAt'>[],
  ): number {
    if (status !== S.APPROVED) return 1;
    const latest = this.latestDocumentPerType(documents as ManufacturerApplicationDocument[]);
    const allRequiredVerified = REQUIRED_ONBOARDING_DOCUMENTS.every((type) =>
      latest.some((d) => d.documentType === type && d.status === OnboardingDocumentStatus.VERIFIED),
    );
    return allRequiredVerified ? 3 : 2;
  }

  private latestDocumentPerType<T extends Pick<ManufacturerApplicationDocument, 'documentType' | 'version'>>(
    documents: T[],
  ): T[] {
    const byType = new Map<string, T[]>();
    for (const d of documents) {
      byType.set(d.documentType, [...(byType.get(d.documentType) || []), d]);
    }
    // OTHER may legitimately hold several distinct files; other types keep only the newest version.
    return [...byType.entries()].flatMap(([type, docs]) =>
      type === OnboardingDocumentType.OTHER ? docs : [docs.reduce((a, b) => (b.version > a.version ? b : a))],
    );
  }

  private missingRequiredDocuments(documents: Pick<ManufacturerApplicationDocument, 'documentType'>[]) {
    return REQUIRED_ONBOARDING_DOCUMENTS.filter((t) => !documents.some((d) => d.documentType === t));
  }

  private assertRequiredDocuments(documents: OnboardingDocumentDto[]) {
    const missing = this.missingRequiredDocuments(documents);
    if (missing.length) {
      throw new BadRequestException(
        `Missing required documents: ${missing.map((t) => ONBOARDING_DOCUMENT_LABELS[t]).join(', ')}`,
      );
    }
  }

  private buildDocumentRows(
    incoming: OnboardingDocumentDto[],
    existing: Pick<ManufacturerApplicationDocument, 'documentType' | 'version'>[],
  ) {
    const nextVersion = new Map<string, number>();
    for (const d of existing) {
      nextVersion.set(d.documentType, Math.max(nextVersion.get(d.documentType) || 0, d.version));
    }
    return incoming.map((d) => {
      const version = (nextVersion.get(d.documentType) || 0) + 1;
      nextVersion.set(d.documentType, version);
      return {
        documentType: d.documentType,
        fileName: d.fileName,
        mimeType: d.mimeType,
        fileSizeBytes: d.fileSizeBytes,
        sha256Checksum: d.sha256Checksum?.toLowerCase() || null,
        s3Key: d.s3Key || null,
        version,
      };
    });
  }

  /**
   * Creates the seller account, or links an existing one when the password matches.
   */
  private async resolveApplicantUser(dto: CreateManufacturerApplicationDto): Promise<string> {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });

    if (existing) {
      const passwordOk = await bcrypt.compare(dto.password, existing.passwordHash);
      if (!passwordOk) {
        throw new ConflictException(
          'An account with this email already exists. Enter that account’s password to link this registration, or log in first.',
        );
      }
      return existing.id;
    }

    const [firstName, ...rest] = dto.fullName.split(/\s+/);
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        phone: normalizePhone(dto.mobile),
        passwordHash: await bcrypt.hash(dto.password, 12),
        firstName: firstName.slice(0, 100),
        lastName: (rest.join(' ') || '-').slice(0, 100),
        platformRole:
          dto.registrationRole === SellerRegistrationRole.DISTRIBUTOR
            ? PlatformRole.DISTRIBUTOR_ADMIN
            : PlatformRole.MANUFACTURER_ADMIN,
        status: UserStatus.PENDING_VERIFICATION,
      },
    });
    return user.id;
  }

  private async resolveReviewer(actorUserId?: string) {
    if (actorUserId && UUID_REGEX.test(actorUserId)) {
      const user = await this.prisma.user.findUnique({
        where: { id: actorUserId },
        select: { id: true, firstName: true, lastName: true },
      });
      if (user) return user;
    }
    return this.prisma.user.findFirst({
      where: { platformRole: PlatformRole.SUPER_ADMIN },
      select: { id: true, firstName: true, lastName: true },
    });
  }

  private async generateReferenceNumber(): Promise<string> {
    const year = new Date().getFullYear();
    for (let attempt = 0; attempt < 8; attempt++) {
      const digits = attempt < 5 ? 4 : 6;
      const n = Math.floor(10 ** (digits - 1) + Math.random() * 9 * 10 ** (digits - 1));
      const ref = `AS-MFR-${year}-${n}`;
      const clash = await this.prisma.manufacturerApplication.findUnique({
        where: { referenceNumber: ref },
        select: { id: true },
      });
      if (!clash) return ref;
    }
    throw new ConflictException('Could not allocate a reference number. Please retry.');
  }

  private async recordAudit(
    actorId: string | undefined,
    organizationId: string | null,
    action: string,
    resourceId: string,
    beforeState: Record<string, unknown>,
    afterState: Record<string, unknown>,
  ) {
    try {
      await this.audit.recordLog({
        actorId,
        organizationId: organizationId || undefined,
        action,
        resourceType: 'MANUFACTURER_APPLICATION',
        resourceId,
        beforeState,
        afterState,
      });
    } catch (err) {
      this.logger.warn(`Audit log write failed for ${action} on ${resourceId}: ${(err as Error).message}`);
    }
  }
}
