import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { EnquiryStatus, EnquiryTopic, Prisma } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateEnquiryDto, EnquiryQueryDto, UpdateEnquiryDto } from './dto/create-support.dto';

const TOPIC_TEAMS: Record<EnquiryTopic, string> = {
  REGULATORY: 'Regulatory consultants',
  MARKETPLACE: 'Marketplace support',
  DISTRIBUTOR: 'Distributor partnerships',
  OTHER: 'Customer support',
};

@Injectable()
export class SupportService {
  private readonly logger = new Logger(SupportService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  findAll(): string {
    return 'Support service initialized';
  }

  async createEnquiry(dto: CreateEnquiryDto) {
    const referenceNumber = await this.generateReference();

    const enquiry = await this.prisma.contactEnquiry.create({
      data: {
        referenceNumber,
        topic: dto.topic,
        fullName: dto.fullName,
        email: dto.email,
        mobile: dto.mobile,
        companyName: dto.companyName || null,
        serviceSlug: dto.serviceSlug || null,
        preferredCallbackDate: dto.preferredCallbackDate ? new Date(dto.preferredCallbackDate) : null,
        message: dto.message,
        attachments: dto.attachments?.length ? (dto.attachments as unknown as Prisma.InputJsonValue) : undefined,
      },
    });

    try {
      await this.notifications.sendEmail({
        to: enquiry.email,
        subject: `We’ve received your message (${enquiry.referenceNumber})`,
        html: `<p>Namaste ${enquiry.fullName},</p><p>Thanks for contacting AyurSetu. Your reference is <b>${enquiry.referenceNumber}</b>. Our ${TOPIC_TEAMS[enquiry.topic].toLowerCase()} team will reply within one working day.</p>`,
        text: `Thanks for contacting AyurSetu. Your reference is ${enquiry.referenceNumber}. We will reply within one working day.`,
        category: 'TRANSACTIONAL',
      });
    } catch (err) {
      this.logger.warn(`Enquiry acknowledgement email failed for ${enquiry.referenceNumber}: ${(err as Error).message}`);
    }

    return {
      success: true,
      referenceNumber: enquiry.referenceNumber,
      team: TOPIC_TEAMS[enquiry.topic],
      message: `Thanks, ${enquiry.fullName.split(' ')[0]}. Our ${TOPIC_TEAMS[enquiry.topic].toLowerCase()} team will reply within one working day.`,
    };
  }

  async findAllAdmin(query: EnquiryQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;

    const where: Prisma.ContactEnquiryWhereInput = {};
    if (query.status) where.status = query.status;
    if (query.topic) where.topic = query.topic;
    if (query.q) {
      where.OR = [
        { referenceNumber: { contains: query.q, mode: 'insensitive' } },
        { fullName: { contains: query.q, mode: 'insensitive' } },
        { email: { contains: query.q, mode: 'insensitive' } },
        { companyName: { contains: query.q, mode: 'insensitive' } },
        { mobile: { contains: query.q } },
      ];
    }

    const [total, items, grouped] = await Promise.all([
      this.prisma.contactEnquiry.count({ where }),
      this.prisma.contactEnquiry.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { assignedTo: { select: { id: true, firstName: true, lastName: true } } },
      }),
      this.prisma.contactEnquiry.groupBy({ by: ['status'], _count: { status: true } }),
    ]);

    const byStatus = grouped.reduce(
      (acc, g) => ({ ...acc, [g.status]: g._count.status }),
      {} as Record<string, number>,
    );

    return {
      items,
      counts: {
        all: Object.values(byStatus).reduce((a, b) => a + b, 0),
        new: byStatus[EnquiryStatus.NEW] || 0,
        inProgress: byStatus[EnquiryStatus.IN_PROGRESS] || 0,
        resolved: byStatus[EnquiryStatus.RESOLVED] || 0,
        closed: byStatus[EnquiryStatus.CLOSED] || 0,
      },
      meta: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  }

  async updateEnquiry(id: string, dto: UpdateEnquiryDto, actorUserId: string) {
    const existing = await this.prisma.contactEnquiry.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Enquiry '${id}' not found`);

    const resolving =
      dto.status && (dto.status === EnquiryStatus.RESOLVED || dto.status === EnquiryStatus.CLOSED);

    return this.prisma.contactEnquiry.update({
      where: { id },
      data: {
        status: dto.status,
        internalNotes: dto.internalNotes ?? undefined,
        assignedToId: dto.assignToMe ? actorUserId : undefined,
        resolvedAt: resolving ? existing.resolvedAt || new Date() : dto.status ? null : undefined,
      },
      include: { assignedTo: { select: { id: true, firstName: true, lastName: true } } },
    });
  }

  private async generateReference(): Promise<string> {
    const year = new Date().getFullYear();
    for (let attempt = 0; attempt < 8; attempt++) {
      const digits = attempt < 5 ? 4 : 6;
      const ref = `AS-ENQ-${year}-${Math.floor(10 ** (digits - 1) + Math.random() * 9 * 10 ** (digits - 1))}`;
      const clash = await this.prisma.contactEnquiry.findUnique({ where: { referenceNumber: ref }, select: { id: true } });
      if (!clash) return ref;
    }
    throw new ConflictException('Could not allocate a reference number. Please retry.');
  }
}
