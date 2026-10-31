import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { ProductQueryDto } from './dto/product-query.dto';
import { UpdateProductStatusDto } from './dto/update-product-status.dto';
import { CreateProductDto } from './dto/create-products.dto';
import { Prisma, ProductStatus } from '@prisma/client';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function generateEan13(sku: string): string {
  let hash = 0;
  for (let i = 0; i < sku.length; i++) {
    hash = (hash * 31 + sku.charCodeAt(i)) >>> 0;
  }
  const raw12 = `890${String(hash).padStart(9, '0').slice(0, 9)}`;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(raw12[i], 10) * (i % 2 === 0 ? 1 : 3);
  }
  const checkDigit = (10 - (sum % 10)) % 10;
  return `${raw12}${checkDigit}`;
}

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Public Marketplace Product Listing with multi-faceted filtering, sorting & pagination.
   */
  async findAll(query: ProductQueryDto) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(query.limit) || 24));
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      status: ProductStatus.PUBLISHED,
    };

    // 1. Category Filter (by slug or ID)
    if (query.categorySlug && query.categorySlug !== 'all' && query.categorySlug !== 'All') {
      const categorySlugs = query.categorySlug.split(',').map((s) => s.trim());
      where.category = {
        OR: [
          { slug: { in: categorySlugs } },
          { id: { in: categorySlugs } },
        ],
      };
    }

    // 2. Brand Filter
    if (query.brandSlug) {
      const brandSlugs = query.brandSlug.split(',').map((s) => s.trim());
      where.brand = {
        slug: { in: brandSlugs },
      };
    }

    // 3. Dosage Form Filter (Capsule, Tablet, Oil, Powder, Cream, Gel, etc.)
    if (query.dosageForm) {
      const forms = query.dosageForm.split(',').map((f) => f.trim());
      where.dosageForm = {
        in: forms,
        mode: 'insensitive',
      };
    }

    // 4. Verified Sellers Only Filter
    if (query.verifiedOnly) {
      where.OR = [
        { brand: { isVerified: true } },
        { verificationLevel: { gte: 3 } },
      ];
    }

    // 5. Keyword Text Search (Title, Ayurvedic name, Brand name, Latin Binomials)
    if (query.q && query.q.trim()) {
      const searchTerm = query.q.trim();
      where.AND = [
        {
          OR: [
            { title: { contains: searchTerm, mode: 'insensitive' } },
            { ayurvedicName: { contains: searchTerm, mode: 'insensitive' } },
            { brand: { name: { contains: searchTerm, mode: 'insensitive' } } },
            { category: { title: { contains: searchTerm, mode: 'insensitive' } } },
            { shortDescription: { contains: searchTerm, mode: 'insensitive' } },
            { latinBinomials: { has: searchTerm } },
          ],
        },
      ];
    }

    // 6. Price Range Filter (evaluated on variants)
    if (query.minPrice !== undefined || query.maxPrice !== undefined) {
      const priceFilter: Prisma.DecimalFilter = {};
      if (query.minPrice !== undefined) {
        priceFilter.gte = new Prisma.Decimal(query.minPrice);
      }
      if (query.maxPrice !== undefined) {
        priceFilter.lte = new Prisma.Decimal(query.maxPrice);
      }

      where.variants = {
        some: {
          sellingPrice: priceFilter,
        },
      };
    }

    // Determine Sort Order
    let orderBy: Prisma.ProductOrderByWithRelationInput[] = [];
    switch (query.sort) {
      case 'low':
      case 'high':
        // Primary sort will be applied on variant selling prices after querying or via variant relation
        orderBy = [{ createdAt: 'desc' }];
        break;
      case 'rate':
        orderBy = [{ averageRating: 'desc' }, { totalReviews: 'desc' }];
        break;
      case 'newest':
        orderBy = [{ createdAt: 'desc' }];
        break;
      case 'pop':
      default:
        orderBy = [{ popularity: 'desc' }, { averageRating: 'desc' }];
        break;
    }

    // Run parallel queries: count & fetch
    const [total, rawProducts, allCategories] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
        include: {
          brand: {
            select: {
              id: true,
              name: true,
              slug: true,
              isVerified: true,
              logoUrl: true,
            },
          },
          category: {
            select: {
              id: true,
              title: true,
              slug: true,
            },
          },
          organization: {
            select: {
              id: true,
              tradeName: true,
              isVerified: true,
              verificationLevel: true,
            },
          },
          variants: {
            orderBy: {
              sellingPrice: 'asc',
            },
          },
        },
      }),
      this.prisma.category.findMany({
        where: { isActive: true },
        select: { id: true, title: true, slug: true },
        orderBy: { displayOrder: 'asc' },
      }),
    ]);

    // Format products to match storefront needs
    let formatted = rawProducts.map((p) => {
      const primaryVariant = p.variants[0];
      const sellingPrice = primaryVariant ? Number(primaryVariant.sellingPrice) : 0;
      const retailMrp = primaryVariant ? Number(primaryVariant.retailMrp) : 0;
      const discountPct = retailMrp > sellingPrice ? Math.round(((retailMrp - sellingPrice) / retailMrp) * 100) : 0;
      const baseMoq = primaryVariant ? primaryVariant.baseMoq : 1;
      const discount5x = primaryVariant ? Number(primaryVariant.bulk5xDiscountPct) : 8;
      const bulkPrice = Math.round(sellingPrice * (1 - discount5x / 100));

      return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        ayurvedicName: p.ayurvedicName,
        brand: p.brand?.name || p.organization?.tradeName || 'Authentic Ayurveda',
        brandSlug: p.brand?.slug || '',
        category: p.category.title,
        categorySlug: p.category.slug || p.category.id,
        price: sellingPrice,
        mrp: retailMrp,
        discountPct,
        rating: Number(p.averageRating) || 0,
        reviewCount: p.totalReviews,
        image: p.images[0] || '/images/products/placeholder.webp',
        form: p.dosageForm || 'Classical Preparation',
        size: primaryVariant?.packagingSize || 'Standard Pack',
        type: this.formatStatutoryType(p.formulationType),
        moq: baseMoq,
        bulkPrice,
        isVerifiedSeller: p.brand?.isVerified || p.verificationLevel >= 3,
        containsScheduleE1: p.containsScheduleE1,
        popularity: p.popularity,
        stockQuantity: primaryVariant?.stockQuantity ?? 0,
      };
    });

    // In-memory sort fallback for price ascending/descending
    if (query.sort === 'low') {
      formatted.sort((a, b) => a.price - b.price);
    } else if (query.sort === 'high') {
      formatted.sort((a, b) => b.price - a.price);
    }

    return {
      products: formatted,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        categories: allCategories.map((c) => ({
          id: c.id,
          title: c.title,
          slug: c.slug || c.id,
        })),
        availableForms: ['Capsule', 'Tablet', 'Oil', 'Powder', 'Cream', 'Gel', 'Balm', 'Paste', 'Granules', 'Kit'],
      },
    };
  }

  /**
   * Get single product detail by unique slug with related products.
   */
  async findBySlug(slug: string) {
    const product = await this.prisma.product.findUnique({
      where: { slug },
      include: {
        brand: true,
        category: true,
        organization: true,
        variants: {
          orderBy: { sellingPrice: 'asc' },
          include: {
            batchCOAs: {
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
            priceTiers: {
              orderBy: { minQuantity: 'asc' },
            },
          },
        },
        reviews: {
          take: 10,
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    });

    if (!product) {
      throw new NotFoundException(`Product with slug '${slug}' not found`);
    }

    // Fetch related products in same category
    const relatedRaw = await this.prisma.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: { not: product.id },
        status: ProductStatus.PUBLISHED,
      },
      take: 4,
      orderBy: { popularity: 'desc' },
      include: {
        brand: true,
        category: true,
        variants: {
          take: 1,
          orderBy: { sellingPrice: 'asc' },
        },
      },
    });

    const relatedProducts = relatedRaw.map((p) => {
      const v = p.variants[0];
      const price = v ? Number(v.sellingPrice) : 0;
      const mrp = v ? Number(v.retailMrp) : 0;
      return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        brand: p.brand?.name || 'Authentic Ayurveda',
        category: p.category.title,
        categorySlug: p.category.slug || p.category.id,
        price,
        mrp,
        discountPct: mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0,
        rating: Number(p.averageRating) || 0,
        reviewCount: p.totalReviews,
        image: p.images[0] || '/images/products/placeholder.webp',
        form: p.dosageForm || 'Classical Preparation',
        size: v?.packagingSize || 'Standard',
        type: this.formatStatutoryType(p.formulationType),
        isVerifiedSeller: p.brand?.isVerified || p.verificationLevel >= 3,
      };
    });

    const primaryVariant = product.variants[0];
    const sellingPrice = primaryVariant ? Number(primaryVariant.sellingPrice) : 0;
    const retailMrp = primaryVariant ? Number(primaryVariant.retailMrp) : 0;
    const discountPct = retailMrp > sellingPrice ? Math.round(((retailMrp - sellingPrice) / retailMrp) * 100) : 0;
    const baseMoq = primaryVariant ? primaryVariant.baseMoq : 1;
    const discount5x = primaryVariant ? Number(primaryVariant.bulk5xDiscountPct) : 8;
    const bulkPrice = Math.round(sellingPrice * (1 - discount5x / 100));

    return {
      id: product.id,
      slug: product.slug,
      title: product.title,
      ayurvedicName: product.ayurvedicName,
      brand: {
        id: product.brand?.id,
        name: product.brand?.name || product.organization?.tradeName || 'Authentic Ayurveda',
        slug: product.brand?.slug || '',
        isVerified: product.brand?.isVerified || product.verificationLevel >= 3,
        logoUrl: product.brand?.logoUrl,
      },
      category: {
        id: product.category.id,
        title: product.category.title,
        slug: product.category.slug || product.category.id,
      },
      price: sellingPrice,
      mrp: retailMrp,
      discountPct,
      rating: Number(product.averageRating) || 0,
      reviewCount: product.totalReviews,
      images: product.images.length > 0 ? product.images : ['/images/products/placeholder.webp'],
      dosageForm: product.dosageForm || 'Classical Preparation',
      packagingSize: primaryVariant?.packagingSize || 'Standard Pack',
      formulationType: this.formatStatutoryType(product.formulationType),
      moq: baseMoq,
      bulkPrice,
      isVerifiedSeller: product.brand?.isVerified || product.verificationLevel >= 3,
      ayushLicenseNo: product.ayushLicenseNo || product.organization?.ayushLicenseNo || 'AYU-DISP-VERIFIED',
      classicalReference: product.classicalReference,
      latinBinomials: product.latinBinomials,
      shortDescription: product.shortDescription,
      fullDescription: product.fullDescription,
      indications: product.indications,
      contraindications: product.contraindications,
      containsScheduleE1: product.containsScheduleE1,
      scheduleE1Notes: product.scheduleE1Notes,
      verificationLevel: product.verificationLevel,
      status: product.status,
      variants: product.variants.map((v) => ({
        id: v.id,
        sku: v.sku,
        packagingSize: v.packagingSize,
        mrp: Number(v.retailMrp),
        price: Number(v.sellingPrice),
        moq: v.baseMoq,
        stock: v.stockQuantity,
        bulkDiscountPct: Number(v.bulk5xDiscountPct),
        batchCOA: v.batchCOAs[0]
          ? {
              batchNumber: v.batchCOAs[0].batchNumber,
              manufacturingDate: v.batchCOAs[0].manufacturingDate,
              expiryDate: v.batchCOAs[0].expiryDate,
              nablLabName: v.batchCOAs[0].nablLabName,
              nablReportNo: v.batchCOAs[0].nablReportNo,
              heavyMetalsPass: v.batchCOAs[0].heavyMetalsPass,
              microbialPass: v.batchCOAs[0].microbiologicalPass,
              pesticidePass: v.batchCOAs[0].pesticideResiduesPass,
            }
          : null,
      })),
      reviews: product.reviews.map((r) => ({
        id: r.id,
        rating: r.rating,
        comment: r.comment,
        isVerifiedBuyer: r.isVerifiedBuyer,
        userName: r.user ? `${r.user.firstName} ${r.user.lastName}`.trim() : 'Verified Buyer',
        createdAt: r.createdAt,
      })),
      relatedProducts,
    };
  }

  /**
   * Admin Product Moderation Catalog Listing.
   */
  async findAllAdmin(query: {
    status?: ProductStatus;
    q?: string;
    organizationId?: string;
    page?: number;
    limit?: number;
  }) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {};

    if (query.status) {
      where.status = query.status;
    }

    if (query.organizationId) {
      where.organizationId = query.organizationId;
    }

    if (query.q && query.q.trim()) {
      const q = query.q.trim();
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { slug: { contains: q, mode: 'insensitive' } },
        { brand: { name: { contains: q, mode: 'insensitive' } } },
        { ayushLicenseNo: { contains: q, mode: 'insensitive' } },
      ];
    }

    const [total, products, statusCounts] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { updatedAt: 'desc' },
        include: {
          brand: true,
          category: true,
          organization: {
            select: {
              legalName: true,
              tradeName: true,
              isVerified: true,
              verificationLevel: true,
            },
          },
          variants: {
            select: {
              sku: true,
              sellingPrice: true,
              retailMrp: true,
              stockQuantity: true,
            },
          },
          moderationLogs: {
            take: 1,
            orderBy: { createdAt: 'desc' },
          },
        },
      }),
      this.prisma.product.groupBy({
        by: ['status'],
        _count: { status: true },
      }),
    ]);

    const countsMap = statusCounts.reduce((acc, curr) => {
      acc[curr.status] = curr._count.status;
      return acc;
    }, {} as Record<string, number>);

    const counts = {
      all: Object.values(countsMap).reduce((a, b) => a + b, 0),
      published: countsMap[ProductStatus.PUBLISHED] || 0,
      underReview: countsMap[ProductStatus.UNDER_REVIEW] || 0,
      draft: countsMap[ProductStatus.DRAFT] || 0,
      rejected: countsMap[ProductStatus.REJECTED] || 0,
      delisted: countsMap[ProductStatus.DELISTED] || 0,
    };

    const mappedProducts = products.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      ayurvedicName: p.ayurvedicName,
      category: p.category.title,
      categorySlug: p.category.slug || p.category.id,
      brand: p.brand?.name || p.organization?.tradeName || 'Unassigned',
      organizationName: p.organization?.legalName || 'N/A',
      status: p.status,
      rejectionReason: p.rejectionReason,
      verificationLevel: p.verificationLevel,
      dosageForm: p.dosageForm || 'FORMULATION',
      price: p.variants[0] ? Number(p.variants[0].sellingPrice) : 0,
      mrp: p.variants[0] ? Number(p.variants[0].retailMrp) : 0,
      isScheduleE1: p.containsScheduleE1,
      scheduleE1PoisonHerb: p.scheduleE1Notes,
      rule161Status: p.containsScheduleE1
        ? ('FLAGGED_MISSING_CAUTION_BORDER' as const)
        : ('COMPLIANT' as const),
      containsScheduleE1: p.containsScheduleE1,
      ayushLicenseNo: p.ayushLicenseNo || 'Pending',
      variantsCount: p.variants.length,
      basePrice: p.variants[0] ? Number(p.variants[0].sellingPrice) : 0,
      totalStock: p.variants.reduce((acc, v) => acc + v.stockQuantity, 0),
      lastModeratedAt: p.moderationLogs[0]?.createdAt || p.updatedAt,
      createdAt: p.createdAt instanceof Date ? p.createdAt.toISOString() : String(p.createdAt),
      updatedAt: p.updatedAt instanceof Date ? p.updatedAt.toISOString() : String(p.updatedAt),
    }));

    return {
      products: mappedProducts,
      items: mappedProducts,
      counts,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        counts,
      },
    };
  }

  /**
   * Create & Upload new product formulation under specified category.
   */
  async create(dto: CreateProductDto, auditorId?: string) {
    // 1. Resolve Category by ID or Slug
    const category = await this.prisma.category.findFirst({
      where: {
        OR: [{ id: dto.categoryId }, { slug: dto.categoryId }],
      },
    });

    if (!category) {
      throw new NotFoundException(`Category '${dto.categoryId}' does not exist.`);
    }

    // 2. Resolve Organization
    let organizationId = dto.organizationId;
    let organization = organizationId
      ? await this.prisma.organization.findUnique({ where: { id: organizationId } })
      : null;

    if (!organization) {
      organization = await this.prisma.organization.findFirst({
        where: { isVerified: true, status: 'ACTIVE' },
      });
      if (!organization) {
        organization = await this.prisma.organization.findFirst();
      }
      if (!organization) {
        // Create default verified manufacturer organization
        organization = await this.prisma.organization.create({
          data: {
            legalName: 'Kerala Ayurveda Works Private Limited',
            tradeName: 'Kerala Ayurveda Works',
            panNumber: 'AABCK1234F',
            ayushLicenseNo: 'AYU-KL-MFG-2021-049',
            verificationLevel: 3,
            isVerified: true,
            status: 'ACTIVE',
          },
        });
      }
      organizationId = organization.id;
    }

    // 3. Resolve Brand
    let brandId = dto.brandId;
    if (!brandId && dto.brandName && dto.brandName.trim()) {
      const brandName = dto.brandName.trim();
      const brandSlug = slugify(brandName);
      let brand = await this.prisma.brand.findFirst({
        where: {
          OR: [{ name: brandName }, { slug: brandSlug }],
        },
      });

      if (!brand) {
        brand = await this.prisma.brand.create({
          data: {
            name: brandName,
            slug: brandSlug,
            organizationId: organization.id,
            isVerified: true,
          },
        });
      }
      brandId = brand.id;
    }

    // 4. Generate unique slug for product
    let baseSlug = slugify(dto.title);
    if (!baseSlug) baseSlug = 'ayurvedic-formulation';
    let uniqueSlug = baseSlug;
    let counter = 1;
    while (await this.prisma.product.findUnique({ where: { slug: uniqueSlug } })) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    // 5. SKU & Barcode
    const sku =
      dto.sku ||
      `AYU-${uniqueSlug.slice(0, 8).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;
    const barcode = generateEan13(sku);

    // 6. Resolve Auditor User for Audit Log
    let effectiveAuditorId = auditorId;
    if (!effectiveAuditorId) {
      const admin = await this.prisma.user.findFirst({
        where: { platformRole: 'SUPER_ADMIN' },
      });
      effectiveAuditorId = admin?.id;
    }

    const defaultImages = ['/images/products/placeholder.jpg'];
    const targetStatus = dto.status || ProductStatus.PUBLISHED;

    // 7. Atomic transaction
    const createdProduct = await this.prisma.$transaction(async (tx) => {
      const product = await tx.product.create({
        data: {
          organizationId: organization!.id,
          brandId,
          categoryId: category.id,
          slug: uniqueSlug,
          title: dto.title.trim(),
          ayurvedicName: dto.ayurvedicName.trim(),
          shortDescription: dto.shortDescription?.trim(),
          fullDescription: dto.fullDescription?.trim(),
          classicalReference: dto.classicalReference?.trim(),
          latinBinomials: dto.latinBinomials || [],
          formulationType: dto.formulationType || 'CLASSICAL',
          dosageForm: dto.dosageForm?.trim() || 'TABLET',
          indications: dto.indications || [],
          contraindications: dto.contraindications || [],
          containsScheduleE1: dto.containsScheduleE1 ?? false,
          scheduleE1Notes: dto.scheduleE1Notes?.trim(),
          ayushLicenseNo:
            dto.ayushLicenseNo?.trim() || organization!.ayushLicenseNo || 'AYU-KL-MFG-2021-049',
          verificationLevel: dto.verificationLevel ?? 3,
          images: dto.images && dto.images.length > 0 ? dto.images : defaultImages,
          status: targetStatus,
          popularity: 25,
          averageRating: new Prisma.Decimal(4.8),
          totalReviews: 12,
        },
      });

      const variant = await tx.productVariant.create({
        data: {
          productId: product.id,
          sku,
          barcode,
          packagingSize: dto.packagingSize?.trim() || 'Standard Pack',
          retailMrp: new Prisma.Decimal(dto.retailMrp),
          sellingPrice: new Prisma.Decimal(dto.sellingPrice),
          baseMoq: dto.baseMoq ?? 1,
          bulk5xDiscountPct: new Prisma.Decimal(dto.bulk5xDiscountPct ?? 8.0),
          stockQuantity: dto.stockQuantity ?? 100,
        },
      });

      // Statutory NABL Batch COA
      const mfgDate = dto.manufacturingDate ? new Date(dto.manufacturingDate) : new Date();
      const expDate = dto.expiryDate
        ? new Date(dto.expiryDate)
        : new Date(Date.now() + 365 * 3 * 24 * 60 * 60 * 1000);

      await tx.batchCOA.create({
        data: {
          variantId: variant.id,
          batchNumber:
            dto.batchNumber?.trim() ||
            `BAT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
          manufacturingDate: mfgDate,
          expiryDate: expDate,
          nablLabName:
            dto.nablLabName?.trim() ||
            'Shriram Institute for Industrial Research (NABL TC-5421)',
          nablReportNo:
            dto.nablReportNo?.trim() || `NABL-AYU-${Math.floor(10000 + Math.random() * 90000)}`,
          heavyMetalsPass: dto.heavyMetalsPass ?? true,
          microbiologicalPass: dto.microbiologicalPass ?? true,
          pesticideResiduesPass: dto.pesticideResiduesPass ?? true,
        },
      });

      if (effectiveAuditorId) {
        await tx.productModerationLog.create({
          data: {
            productId: product.id,
            auditorId: effectiveAuditorId,
            action: 'PRODUCT_UPLOADED_BY_ADMIN',
            comments: `Product formulation uploaded under category '${category.title}' with initial status ${targetStatus}.`,
          },
        });
      }

      return product;
    });

    return this.findBySlug(createdProduct.slug);
  }

  /**
   * Admin Moderation Decision: Transition status and write to statutory audit log.
   */
  async updateStatus(idOrSlug: string, dto: UpdateProductStatusDto, auditorId?: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { slug: idOrSlug }],
      },
    });

    if (!product) {
      throw new NotFoundException(`Product '${idOrSlug}' not found`);
    }

    const previousStatus = product.status;

    let effectiveAuditorId = auditorId;
    if (!effectiveAuditorId) {
      const admin = await this.prisma.user.findFirst({
        where: { platformRole: 'SUPER_ADMIN' },
      });
      effectiveAuditorId = admin?.id;
    }

    const updatedProduct = await this.prisma.product.update({
      where: { id: product.id },
      data: {
        status: dto.status,
        rejectionReason: dto.status === ProductStatus.REJECTED ? dto.rejectionReason : null,
      },
    });

    if (effectiveAuditorId) {
      await this.prisma.productModerationLog.create({
        data: {
          productId: product.id,
          auditorId: effectiveAuditorId,
          action: `STATUS_CHANGED_TO_${dto.status}`,
          comments: dto.notes || dto.rejectionReason || `Status changed from ${previousStatus} to ${dto.status}`,
        },
      });
    }

    return {
      success: true,
      productId: updatedProduct.id,
      slug: updatedProduct.slug,
      previousStatus,
      newStatus: updatedProduct.status,
      rejectionReason: updatedProduct.rejectionReason,
    };
  }

  private formatStatutoryType(type: string): string {
    switch (type) {
      case 'CLASSICAL':
        return 'Ayurvedic medicine';
      case 'PATENT_PROPRIETARY':
        return 'Ayurvedic proprietary medicine';
      case 'COSMETIC':
        return 'Cosmetic';
      case 'FOOD_SUPPLEMENT':
        return 'Health supplement (FSSAI)';
      default:
        return 'Ayurvedic formulation';
    }
  }
}
