import { BadRequestException, ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { Prisma, ProductStatus, WholesaleEnquiryStatus, WholesaleQuoteStatus } from '@prisma/client';
import { PrismaService } from '../../database/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import {
  CatalogueQueryDto,
  CreateWholesaleEnquiryDto,
  CreateWholesaleQuoteDto,
  RespondQuoteDto,
  TrackEnquiryDto,
  UpdateWholesaleEnquiryDto,
  WholesaleEnquiryQueryDto,
} from './dto/distributors.dto';

const ENQUIRY_INCLUDE = {
  items: true,
  quotes: { include: { lines: true }, orderBy: { createdAt: 'asc' } },
  assignedTo: { select: { id: true, firstName: true, lastName: true } },
} satisfies Prisma.WholesaleEnquiryInclude;

@Injectable()
export class DistributorsService {
  private readonly logger = new Logger(DistributorsService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly notifications: NotificationsService,
  ) {}

  findAll(): string {
    return 'Distributors service initialized';
  }

  // --------------------------------------------------------------- public

  /** Indicative wholesale pricing for published products: MOQ price and the 5x-MOQ price. */
  async catalogue(query: CatalogueQueryDto) {
    const where: Prisma.ProductWhereInput = { status: ProductStatus.PUBLISHED, variants: { some: {} } };
    if (query.category && query.category !== 'all') {
      where.category = { OR: [{ slug: query.category }, { id: query.category }] };
    }
    if (query.q) {
      where.OR = [
        { title: { contains: query.q, mode: 'insensitive' } },
        { ayurvedicName: { contains: query.q, mode: 'insensitive' } },
        { brand: { name: { contains: query.q, mode: 'insensitive' } } },
      ];
    }

    const [rows, categories] = await Promise.all([
      this.prisma.product.findMany({
        where,
        take: query.limit || 24,
        orderBy: [{ popularity: 'desc' }, { title: 'asc' }],
        include: {
          brand: { select: { name: true, isVerified: true } },
          organization: { select: { tradeName: true } },
          category: { select: { id: true, title: true, slug: true } },
          variants: { orderBy: { sellingPrice: 'asc' }, take: 1 },
        },
      }),
      this.prisma.category.findMany({
        where: { isActive: true },
        select: { id: true, title: true, slug: true },
        orderBy: { displayOrder: 'asc' },
      }),
    ]);

    const items = rows.map((p) => {
      const v = p.variants[0];
      const moqPrice = Number(v.sellingPrice);
      const discount = Number(v.bulk5xDiscountPct);
      return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        manufacturer: p.brand?.name || p.organization?.tradeName || 'Verified manufacturer',
        isVerified: Boolean(p.brand?.isVerified),
        category: p.category.title,
        categorySlug: p.category.slug || p.category.id,
        image: p.images[0] || null,
        packagingSize: v.packagingSize,
        moq: v.baseMoq,
        moqPrice,
        fiveXPrice: Math.round(moqPrice * (1 - discount / 100)),
      };
    });

    return { items, categories };
  }

  async createEnquiry(dto: CreateWholesaleEnquiryDto) {
    // Collapse duplicate lines for the same product.
    const merged = new Map<string, { productId?: string; productName: string; quantity: number }>();
    for (const it of dto.items) {
      const key = it.productId || `name:${it.productName.toLowerCase()}`;
      const prev = merged.get(key);
      if (prev) prev.quantity += it.quantity;
      else merged.set(key, { productId: it.productId, productName: it.productName, quantity: it.quantity });
    }

    // Only keep product links that really exist, so a stale id never fails the whole enquiry.
    const ids = [...merged.values()].map((i) => i.productId).filter((x): x is string => Boolean(x));
    const known = ids.length
      ? new Set((await this.prisma.product.findMany({ where: { id: { in: ids } }, select: { id: true } })).map((p) => p.id))
      : new Set<string>();

    const referenceNumber = await this.generateReference();
    const enquiry = await this.prisma.wholesaleEnquiry.create({
      data: {
        referenceNumber,
        businessName: dto.businessName,
        contactPerson: dto.contactPerson,
        mobile: dto.mobile,
        email: dto.email || null,
        deliveryCity: dto.deliveryCity || null,
        businessType: dto.businessType,
        message: dto.message || null,
        items: {
          create: [...merged.values()].map((i) => ({
            productId: i.productId && known.has(i.productId) ? i.productId : null,
            productName: i.productName,
            quantity: i.quantity,
          })),
        },
      },
      include: { items: true },
    });

    if (enquiry.email) {
      try {
        await this.notifications.sendEmail({
          to: enquiry.email,
          subject: `We’ve received your wholesale enquiry (${enquiry.referenceNumber})`,
          html: `<p>Namaste ${enquiry.contactPerson},</p><p>Thanks for your wholesale enquiry for ${enquiry.items.length} product(s). Your reference is <b>${enquiry.referenceNumber}</b>. We will share it with matching verified manufacturers and they usually reply within 2 working days.</p>`,
          text: `Thanks for your wholesale enquiry. Your reference is ${enquiry.referenceNumber}. Suppliers usually reply within 2 working days.`,
          category: 'TRANSACTIONAL',
        });
      } catch (err) {
        this.logger.warn(`Wholesale acknowledgement email failed for ${enquiry.referenceNumber}: ${(err as Error).message}`);
      }
    }

    return {
      success: true,
      referenceNumber: enquiry.referenceNumber,
      itemCount: enquiry.items.length,
      message: `Thanks, ${enquiry.contactPerson.split(' ')[0]}. Matching verified manufacturers will reply within 2 working days.`,
    };
  }

  // ---------------------------------------------------------------- admin

  async listEnquiries(query: WholesaleEnquiryQueryDto) {
    const page = query.page || 1;
    const limit = query.limit || 20;
    const where: Prisma.WholesaleEnquiryWhereInput = {};
    if (query.status) where.status = query.status;
    if (query.businessType) where.businessType = query.businessType;
    if (query.q) {
      where.OR = [
        { referenceNumber: { contains: query.q, mode: 'insensitive' } },
        { businessName: { contains: query.q, mode: 'insensitive' } },
        { contactPerson: { contains: query.q, mode: 'insensitive' } },
        { email: { contains: query.q, mode: 'insensitive' } },
        { mobile: { contains: query.q } },
      ];
    }

    const [total, items, grouped] = await Promise.all([
      this.prisma.wholesaleEnquiry.count({ where }),
      this.prisma.wholesaleEnquiry.findMany({
        where,
        include: ENQUIRY_INCLUDE,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.wholesaleEnquiry.groupBy({ by: ['status'], _count: { status: true } }),
    ]);

    const byStatus = grouped.reduce((acc, g) => ({ ...acc, [g.status]: g._count.status }), {} as Record<string, number>);
    return {
      items,
      counts: {
        all: Object.values(byStatus).reduce((a, b) => a + b, 0),
        new: byStatus[WholesaleEnquiryStatus.NEW] || 0,
        forwarded: byStatus[WholesaleEnquiryStatus.FORWARDED] || 0,
        quoted: byStatus[WholesaleEnquiryStatus.QUOTED] || 0,
        closed: byStatus[WholesaleEnquiryStatus.CLOSED] || 0,
      },
      meta: { total, page, limit, totalPages: Math.max(1, Math.ceil(total / limit)) },
    };
  }

  async updateEnquiry(id: string, dto: UpdateWholesaleEnquiryDto, actorUserId: string) {
    const existing = await this.prisma.wholesaleEnquiry.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Enquiry '${id}' not found`);

    const data: Prisma.WholesaleEnquiryUncheckedUpdateInput = {
      status: dto.status,
      internalNotes: dto.internalNotes ?? undefined,
      assignedToId: dto.assignToMe ? actorUserId : undefined,
    };
    if (dto.status === WholesaleEnquiryStatus.FORWARDED && !existing.forwardedAt) data.forwardedAt = new Date();
    if (dto.status) data.closedAt = dto.status === WholesaleEnquiryStatus.CLOSED ? existing.closedAt || new Date() : null;

    return this.prisma.wholesaleEnquiry.update({ where: { id }, data, include: ENQUIRY_INCLUDE });
  }

  // ------------------------------------------------------- buyer tracking

  /** Reference + mobile together act as the buyer's key; a mismatch looks identical to "not found". */
  private async findForBuyer(referenceNumber: string, mobile: string) {
    const enquiry = await this.prisma.wholesaleEnquiry.findUnique({
      where: { referenceNumber },
      include: { items: true, quotes: { include: { lines: true }, orderBy: { createdAt: 'asc' } } },
    });
    const digits = (v: string) => v.replace(/\D/g, '').slice(-10);
    if (!enquiry || digits(enquiry.mobile) !== digits(mobile)) {
      throw new NotFoundException('We could not find an enquiry with those details. Check the reference and mobile number.');
    }
    return enquiry;
  }

  private presentForBuyer(enquiry: Awaited<ReturnType<DistributorsService['findForBuyer']>>) {
    const today = new Date(new Date().toDateString());
    const qtyByItem = new Map(enquiry.items.map((i) => [i.id, i.quantity]));
    return {
      referenceNumber: enquiry.referenceNumber,
      status: enquiry.status,
      businessName: enquiry.businessName,
      createdAt: enquiry.createdAt,
      items: enquiry.items.map((i) => ({ id: i.id, productName: i.productName, quantity: i.quantity })),
      quotes: enquiry.quotes.map((q) => {
        const lines = q.lines.map((l) => ({ itemId: l.itemId, unitPrice: Number(l.unitPrice) }));
        return {
          id: q.id,
          quoteNumber: q.quoteNumber,
          supplierName: q.supplierName,
          leadTimeDays: q.leadTimeDays,
          validUntil: q.validUntil,
          paymentTerms: q.paymentTerms,
          notes: q.notes,
          status: q.status,
          expired: q.status === WholesaleQuoteStatus.SUBMITTED && q.validUntil < today,
          lines,
          total: lines.reduce((sum, l) => sum + l.unitPrice * (qtyByItem.get(l.itemId) ?? 0), 0),
        };
      }),
    };
  }

  async trackEnquiry(dto: TrackEnquiryDto) {
    return this.presentForBuyer(await this.findForBuyer(dto.referenceNumber, dto.mobile));
  }

  async respondToQuote(quoteId: string, dto: RespondQuoteDto) {
    const enquiry = await this.findForBuyer(dto.referenceNumber, dto.mobile);
    const quote = enquiry.quotes.find((q) => q.id === quoteId);
    if (!quote) throw new NotFoundException('Quote not found for this enquiry.');
    if (quote.status !== WholesaleQuoteStatus.SUBMITTED) {
      throw new ConflictException(`This quote was already ${quote.status.toLowerCase()}.`);
    }
    if (dto.action === 'ACCEPT' && quote.validUntil < new Date(new Date().toDateString())) {
      throw new BadRequestException('This quote has expired. Ask us to request a fresh one.');
    }

    const now = new Date();
    await this.prisma.$transaction(async (tx) => {
      if (dto.action === 'ACCEPT') {
        await tx.wholesaleQuote.update({ where: { id: quoteId }, data: { status: WholesaleQuoteStatus.ACCEPTED, respondedAt: now } });
        // Accepting one quote ends the comparison: the rest are declined automatically.
        await tx.wholesaleQuote.updateMany({
          where: { enquiryId: enquiry.id, id: { not: quoteId }, status: WholesaleQuoteStatus.SUBMITTED },
          data: { status: WholesaleQuoteStatus.DECLINED, respondedAt: now },
        });
        await tx.wholesaleEnquiry.update({ where: { id: enquiry.id }, data: { status: WholesaleEnquiryStatus.CLOSED, closedAt: now } });
      } else {
        await tx.wholesaleQuote.update({ where: { id: quoteId }, data: { status: WholesaleQuoteStatus.DECLINED, respondedAt: now } });
      }
    });

    return this.presentForBuyer(await this.findForBuyer(dto.referenceNumber, dto.mobile));
  }

  // --------------------------------------------------- admin quote entry

  async addQuote(enquiryId: string, dto: CreateWholesaleQuoteDto, actorUserId: string) {
    const enquiry = await this.prisma.wholesaleEnquiry.findUnique({ where: { id: enquiryId }, include: { items: true } });
    if (!enquiry) throw new NotFoundException(`Enquiry '${enquiryId}' not found`);
    if (enquiry.status === WholesaleEnquiryStatus.CLOSED) {
      throw new ConflictException('This enquiry is closed. Reopen it before adding a quote.');
    }

    const validIds = new Set(enquiry.items.map((i) => i.id));
    const seen = new Set<string>();
    for (const l of dto.lines) {
      if (!validIds.has(l.itemId)) throw new BadRequestException('A quote line refers to a product that is not on this enquiry.');
      if (seen.has(l.itemId)) throw new BadRequestException('Each product can be priced only once per quote.');
      seen.add(l.itemId);
    }
    if (new Date(dto.validUntil) < new Date(new Date().toDateString())) {
      throw new BadRequestException('The validity date cannot be in the past.');
    }

    const quoteNumber = await this.generateQuoteNumber();
    const quote = await this.prisma.$transaction(async (tx) => {
      const created = await tx.wholesaleQuote.create({
        data: {
          quoteNumber,
          enquiryId,
          supplierName: dto.supplierName,
          supplierOrgId: dto.supplierOrgId || null,
          leadTimeDays: dto.leadTimeDays,
          validUntil: new Date(dto.validUntil),
          paymentTerms: dto.paymentTerms || null,
          notes: dto.notes || null,
          createdById: actorUserId,
          lines: { create: dto.lines.map((l) => ({ itemId: l.itemId, unitPrice: l.unitPrice })) },
        },
      });
      if (enquiry.status !== WholesaleEnquiryStatus.QUOTED) {
        await tx.wholesaleEnquiry.update({ where: { id: enquiryId }, data: { status: WholesaleEnquiryStatus.QUOTED } });
      }
      return created;
    });

    if (enquiry.email) {
      try {
        await this.notifications.sendEmail({
          to: enquiry.email,
          subject: `A new quote for your enquiry ${enquiry.referenceNumber}`,
          html: `<p>Namaste ${enquiry.contactPerson},</p><p>${quote.supplierName} has sent a quote (${quote.quoteNumber}) for your wholesale enquiry <b>${enquiry.referenceNumber}</b>. Open the Distributors page and choose “Track enquiry” with your reference and mobile number to compare quotes and accept one.</p>`,
          text: `A new quote (${quote.quoteNumber}) is ready for enquiry ${enquiry.referenceNumber}. Track your enquiry on AyurSetu with your reference and mobile number.`,
          category: 'TRANSACTIONAL',
        });
      } catch (err) {
        this.logger.warn(`Quote notification email failed for ${enquiry.referenceNumber}: ${(err as Error).message}`);
      }
    }

    return this.prisma.wholesaleEnquiry.findUnique({ where: { id: enquiryId }, include: ENQUIRY_INCLUDE });
  }

  async withdrawQuote(quoteId: string) {
    const quote = await this.prisma.wholesaleQuote.findUnique({ where: { id: quoteId } });
    if (!quote) throw new NotFoundException(`Quote '${quoteId}' not found`);
    if (quote.status !== WholesaleQuoteStatus.SUBMITTED) {
      throw new ConflictException('Only quotes the buyer has not responded to can be withdrawn.');
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.wholesaleQuote.delete({ where: { id: quoteId } });
      const remaining = await tx.wholesaleQuote.count({ where: { enquiryId: quote.enquiryId } });
      if (remaining === 0) {
        await tx.wholesaleEnquiry.update({ where: { id: quote.enquiryId }, data: { status: WholesaleEnquiryStatus.FORWARDED, forwardedAt: new Date() } });
      }
    });
    return this.prisma.wholesaleEnquiry.findUnique({ where: { id: quote.enquiryId }, include: ENQUIRY_INCLUDE });
  }

  private async generateQuoteNumber(): Promise<string> {
    const year = new Date().getFullYear();
    for (let attempt = 0; attempt < 8; attempt++) {
      const digits = attempt < 5 ? 4 : 6;
      const num = `AS-WQT-${year}-${Math.floor(10 ** (digits - 1) + Math.random() * 9 * 10 ** (digits - 1))}`;
      const clash = await this.prisma.wholesaleQuote.findUnique({ where: { quoteNumber: num }, select: { id: true } });
      if (!clash) return num;
    }
    throw new ConflictException('Could not allocate a quote number. Please retry.');
  }

  private async generateReference(): Promise<string> {
    const year = new Date().getFullYear();
    for (let attempt = 0; attempt < 8; attempt++) {
      const digits = attempt < 5 ? 4 : 6;
      const ref = `AS-WQ-${year}-${Math.floor(10 ** (digits - 1) + Math.random() * 9 * 10 ** (digits - 1))}`;
      const clash = await this.prisma.wholesaleEnquiry.findUnique({ where: { referenceNumber: ref }, select: { id: true } });
      if (!clash) return ref;
    }
    throw new ConflictException('Could not allocate a reference number. Please retry.');
  }
}
