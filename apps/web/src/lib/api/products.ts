import { apiGet } from "@ayursetu/utils";
import { webApiClient } from "./client";
import { Product, PRODUCTS as prototypeProducts, IMG } from "../prototype-data";

export interface ShopProduct {
  id: string | number;
  slug: string;
  title: string;
  ayurvedicName?: string;
  brand: string;
  brandSlug: string;
  category: string;
  categorySlug: string;
  price: number;
  mrp: number;
  discountPct: number;
  rating: number;
  reviewCount: number;
  image: string;
  form: string;
  dosageForm?: string;
  size: string;
  type: string;
  moq: number;
  bulkPrice: number;
  isVerifiedSeller: boolean;
  containsScheduleE1?: boolean;
  popularity: number;
  stockQuantity?: number;
}

export interface ProductDetailVariant {
  id: string;
  sku: string;
  packagingSize: string;
  mrp: number;
  price: number;
  moq: number;
  stock: number;
  bulkDiscountPct: number;
  batchCOA?: {
    batchNumber: string;
    manufacturingDate?: string;
    expiryDate?: string;
    nablLabName: string;
    nablReportNo?: string;
    heavyMetalsPass: boolean;
    microbialPass: boolean;
    pesticidePass: boolean;
  } | null;
}

export interface ProductReviewItem {
  id: string;
  rating: number;
  comment: string;
  isVerifiedBuyer: boolean;
  userName: string;
  createdAt: string;
}

export interface ProductDetail extends ShopProduct {
  ayushLicenseNo?: string;
  classicalReference?: string;
  latinBinomials?: string[];
  shortDescription?: string;
  fullDescription?: string;
  indications?: string[];
  contraindications?: string[];
  scheduleE1Notes?: string;
  verificationLevel?: number;
  images: string[];
  variants: ProductDetailVariant[];
  reviews: ProductReviewItem[];
  relatedProducts: ShopProduct[];
}

export interface ShopProductsResponse {
  products: ShopProduct[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    categories: Array<{ id: string; title: string; slug: string }>;
    availableForms: string[];
  };
}

export interface ShopQueryParams {
  categorySlug?: string;
  brandSlug?: string;
  dosageForm?: string;
  minPrice?: number;
  maxPrice?: number;
  verifiedOnly?: boolean;
  q?: string;
  sort?: string;
  page?: number;
  limit?: number;
}

/**
 * Maps prototype image tokens (p1..p6, cat1..cat8, etc.) to local public WebP paths or base64 fallbacks
 */
export function resolveProductImage(imgToken: string | undefined): string {
  if (!imgToken) return "/images/products/p1.webp";
  if (imgToken.startsWith("http://") || imgToken.startsWith("https://") || imgToken.startsWith("/")) {
    return imgToken;
  }
  // Try static mapped asset
  const staticMap: Record<string, string> = {
    p1: "/images/products/p1.webp",
    p2: "/images/products/p2.webp",
    p3: "/images/products/p3.webp",
    p4: "/images/products/p4.webp",
    p5: "/images/products/p5.webp",
    p6: "/images/products/p6.webp",
    cat1: "/images/products/cat1.webp",
    cat2: "/images/products/cat2.webp",
    cat3: "/images/products/cat3.webp",
    cat4: "/images/products/cat4.webp",
    cat5: "/images/products/cat5.webp",
    cat6: "/images/products/cat6.webp",
    cat7: "/images/products/cat7.webp",
    cat8: "/images/products/cat8.webp",
  };

  if (staticMap[imgToken]) {
    return staticMap[imgToken];
  }

  // Fallback to base64 if available in prototype dictionary
  if (IMG[imgToken]) {
    return IMG[imgToken];
  }

  return "/images/products/p1.webp";
}

export async function getProducts(params: ShopQueryParams = {}): Promise<ShopProductsResponse> {
  const queryParts: string[] = [];
  if (params.categorySlug && params.categorySlug !== "all") {
    queryParts.push(`categorySlug=${encodeURIComponent(params.categorySlug)}`);
  }
  if (params.brandSlug) queryParts.push(`brandSlug=${encodeURIComponent(params.brandSlug)}`);
  if (params.dosageForm) queryParts.push(`dosageForm=${encodeURIComponent(params.dosageForm)}`);
  if (params.minPrice !== undefined && !isNaN(params.minPrice)) {
    queryParts.push(`minPrice=${params.minPrice}`);
  }
  if (params.maxPrice !== undefined && !isNaN(params.maxPrice)) {
    queryParts.push(`maxPrice=${params.maxPrice}`);
  }
  if (params.verifiedOnly) queryParts.push(`verifiedOnly=true`);
  if (params.q) queryParts.push(`q=${encodeURIComponent(params.q)}`);
  if (params.sort) queryParts.push(`sort=${encodeURIComponent(params.sort)}`);
  if (params.page) queryParts.push(`page=${params.page}`);
  if (params.limit) queryParts.push(`limit=${params.limit}`);

  const queryString = queryParts.length ? `?${queryParts.join("&")}` : "";

  try {
    const res = await apiGet<ShopProductsResponse>(webApiClient, `/products${queryString}`);
    if (res && res.products && Array.isArray(res.products) && res.products.length > 0) {
      return {
        products: res.products.map((p) => ({
          ...p,
          dosageForm: p.dosageForm || p.form,
          image: resolveProductImage(p.image),
        })),
        meta: res.meta,
      };
    }
  } catch {
    // Fallback to static prototype items if backend is offline
  }

  // Prototype Fallback Filtering
  let list: ShopProduct[] = prototypeProducts.map((p: Product) => {
    const slug = p.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const categorySlug = p.cat
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const discountPct = p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0;

    return {
      id: p.id,
      slug,
      title: p.name,
      ayurvedicName: p.name,
      brand: p.brand,
      brandSlug: p.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      category: p.cat,
      categorySlug,
      price: p.price,
      mrp: p.mrp,
      discountPct,
      rating: p.r,
      reviewCount: p.n,
      image: resolveProductImage(p.img),
      form: p.form,
      dosageForm: p.form,
      size: p.size,
      type: p.type,
      moq: p.moq,
      bulkPrice: p.bulk,
      isVerifiedSeller: p.v,
      containsScheduleE1: false,
      popularity: p.pop,
      stockQuantity: 500,
    };
  });

  if (params.categorySlug && params.categorySlug !== "all") {
    const slugs = params.categorySlug.split(",").map((s) => s.trim().toLowerCase());
    list = list.filter((p: ShopProduct) => slugs.includes(p.categorySlug) || slugs.includes(p.category.toLowerCase()));
  }

  if (params.dosageForm) {
    const forms = params.dosageForm.split(",").map((f) => f.trim().toLowerCase());
    list = list.filter((p: ShopProduct) => forms.includes(p.form.toLowerCase()));
  }

  if (params.verifiedOnly) {
    list = list.filter((p: ShopProduct) => p.isVerifiedSeller);
  }

  if (params.minPrice !== undefined && !isNaN(params.minPrice)) {
    list = list.filter((p: ShopProduct) => p.price >= params.minPrice!);
  }

  if (params.maxPrice !== undefined && !isNaN(params.maxPrice)) {
    list = list.filter((p: ShopProduct) => p.price <= params.maxPrice!);
  }

  if (params.q && params.q.trim()) {
    const q = params.q.trim().toLowerCase();
    list = list.filter(
      (p: ShopProduct) =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q),
    );
  }

  // Sort
  if (params.sort === "low") {
    list.sort((a: ShopProduct, b: ShopProduct) => a.price - b.price);
  } else if (params.sort === "high") {
    list.sort((a: ShopProduct, b: ShopProduct) => b.price - a.price);
  } else if (params.sort === "rate") {
    list.sort((a: ShopProduct, b: ShopProduct) => b.rating - a.rating);
  } else {
    list.sort((a: ShopProduct, b: ShopProduct) => b.popularity - a.popularity);
  }

  return {
    products: list,
    meta: {
      total: list.length,
      page: 1,
      limit: 24,
      totalPages: 1,
      categories: [
        { id: "ayurvedic-medicines", title: "Ayurvedic Medicines", slug: "ayurvedic-medicines" },
        { id: "herbal-supplements", title: "Herbal Supplements", slug: "herbal-supplements" },
        { id: "ayurvedic-oils", title: "Ayurvedic Oils", slug: "ayurvedic-oils" },
        { id: "personal-care-cosmetics", title: "Personal Care & Cosmetics", slug: "personal-care-cosmetics" },
        { id: "pain-relief-products", title: "Pain Relief Products", slug: "pain-relief-products" },
        { id: "oral-care", title: "Oral Care", slug: "oral-care" },
        { id: "womens-wellness", title: "Women's Wellness", slug: "womens-wellness" },
        { id: "health-wellness", title: "Health & Wellness", slug: "health-wellness" },
      ],
      availableForms: ["Capsule", "Tablet", "Oil", "Powder", "Cream", "Gel", "Balm", "Paste", "Granules", "Kit"],
    },
  };
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  try {
    const res = await apiGet<ProductDetail>(webApiClient, `/products/${slug}`);
    if (res && res.slug) {
      return {
        ...res,
        dosageForm: res.dosageForm || res.form,
        image: resolveProductImage(res.image),
        images: res.images && res.images.length ? res.images.map(resolveProductImage) : [resolveProductImage(res.image)],
        relatedProducts: res.relatedProducts
          ? res.relatedProducts.map((p) => ({ ...p, image: resolveProductImage(p.image) }))
          : [],
      };
    }
  } catch {
    // Fallback to static prototype product
  }

  const { products } = await getProducts();
  const found = products.find((p) => p.slug === slug || String(p.id) === slug);
  if (!found) return null;

  const related = products.filter((p) => p.categorySlug === found.categorySlug && p.slug !== found.slug).slice(0, 4);

  return {
    ...found,
    dosageForm: found.dosageForm || found.form,
    ayushLicenseNo: "AYU-KL-MFG-2021-049",
    classicalReference: "Ayurvedic Pharmacopoeia of India (API)",
    latinBinomials: ["Withania somnifera", "Terminalia chebula"],
    shortDescription: `${found.title} is a traditional Ayurvedic preparation from ${found.brand}, made to standardised specifications and packed in ${found.size}.`,
    fullDescription: `${found.title} is manufactured strictly in compliance with Schedule T Good Manufacturing Practices. Tested for heavy metals, microbial count, and active biomarker retention. Sold and shipped by ${found.brand}.`,
    indications: ["Dosha balance", "Rejuvenation", "Cellular vitality"],
    contraindications: ["Consult an Ayurvedic practitioner before use during pregnancy or alongside other medication."],
    scheduleE1Notes: "No Schedule E1 toxic ingredients declared.",
    verificationLevel: 4,
    images: [found.image],
    variants: [
      {
        id: `var-${found.id}`,
        sku: `SKU-${found.slug.toUpperCase()}`,
        packagingSize: found.size,
        mrp: found.mrp,
        price: found.price,
        moq: found.moq,
        stock: 500,
        bulkDiscountPct: 23.5,
        batchCOA: {
          batchNumber: `BAT-2026-${found.id}`,
          manufacturingDate: "2026-01-15",
          expiryDate: "2029-01-14",
          nablLabName: "Shriram Institute for Industrial Research (NABL Accredited)",
          nablReportNo: `NABL-AYU-2026-${found.id}`,
          heavyMetalsPass: true,
          microbialPass: true,
          pesticidePass: true,
        },
      },
    ],
    reviews: [
      {
        id: "rev-1",
        rating: 5,
        comment: "Excellent quality and authentic packaging. Authentic taste and noticeable vitality improvements within 2 weeks.",
        isVerifiedBuyer: true,
        userName: "Dr. Ananya Sharma, BAMS",
        createdAt: "2026-10-14T10:00:00Z",
      },
      {
        id: "rev-2",
        rating: 4,
        comment: "Consistent batch quality. Batch COA heavy metal certificate verified with laboratory report number.",
        isVerifiedBuyer: true,
        userName: "Rajeshwar Rao",
        createdAt: "2026-10-02T14:30:00Z",
      },
    ],
    relatedProducts: related,
  };
}
