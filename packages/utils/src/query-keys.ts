/**
 * Centralized Query Key Factory for AyurSetu
 *
 * Implements deterministic hierarchical tuple keys for TanStack Query v5.
 * Enables granular, multi-level cache invalidation across both Citizen/Consumer Web
 * and AYUSH Regulatory Admin applications.
 *
 * Pattern:
 * - `queryKeys.<entity>.all`: Base key for root invalidation
 * - `queryKeys.<entity>.lists()`: All list queries for entity
 * - `queryKeys.<entity>.list(filters)`: Specific filtered list
 * - `queryKeys.<entity>.details()`: All detail queries for entity
 * - `queryKeys.<entity>.detail(id)`: Specific entity detail
 * - Sub-resources: `queryKeys.<entity>.<subResource>(id)`
 */

export interface QueryPaginationFilters {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  [key: string]: unknown;
}

export interface ProductQueryFilters extends QueryPaginationFilters {
  category?: string;
  dosha?: 'Vata' | 'Pitta' | 'Kapha' | 'Tridoshic' | string;
  scheduleE1?: boolean;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  verifiedOnly?: boolean;
  classicalSamhita?: string;
}

export interface CaseQueryFilters extends QueryPaginationFilters {
  status?: string;
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT' | string;
  assignedTo?: string;
  organizationId?: string;
  stage?: string;
  riskCategory?: 'LOW' | 'MEDIUM' | 'CRITICAL' | string;
}

export interface LicenseQueryFilters extends QueryPaginationFilters {
  licenseType?: string;
  status?: string;
  state?: string;
  organizationId?: string;
  expiringInDays?: number;
}

export interface OrderQueryFilters extends QueryPaginationFilters {
  status?: string;
  customerId?: string;
  startDate?: string;
  endDate?: string;
}

export interface PractitionerQueryFilters extends QueryPaginationFilters {
  system?: 'Ayurveda' | 'Yoga' | 'Unani' | 'Siddha' | 'Homeopathy' | string;
  specialty?: string;
  verified?: boolean;
  city?: string;
  state?: string;
}

export interface AuditQueryFilters extends QueryPaginationFilters {
  action?: string;
  userId?: string;
  resourceId?: string;
  startDate?: string;
  endDate?: string;
}

/**
 * Normalizes filter objects by sorting keys to ensure deterministic query keys.
 */
export function normalizeFilters<T extends Record<string, unknown> | undefined>(
  filters?: T,
): Record<string, unknown> {
  if (!filters) return {};
  const sortedKeys = Object.keys(filters).sort();
  const normalized: Record<string, unknown> = {};
  for (const key of sortedKeys) {
    const val = filters[key];
    if (val !== undefined && val !== null && val !== '') {
      normalized[key] = val;
    }
  }
  return normalized;
}

export const queryKeys = {
  // Authentication & User Session
  auth: {
    all: ['auth'] as const,
    session: () => [...queryKeys.auth.all, 'session'] as const,
    user: (id: string) => [...queryKeys.auth.all, 'user', id] as const,
    permissions: () => [...queryKeys.auth.all, 'permissions'] as const,
  },

  // E-Commerce / Consumer Products & Formulations
  products: {
    all: ['products'] as const,
    lists: () => [...queryKeys.products.all, 'list'] as const,
    list: (filters?: ProductQueryFilters) =>
      [...queryKeys.products.lists(), normalizeFilters(filters)] as const,
    details: () => [...queryKeys.products.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.products.details(), String(id)] as const,
    categories: () => [...queryKeys.products.all, 'categories'] as const,
    featured: () => [...queryKeys.products.all, 'featured'] as const,
    formulation: (id: string | number) =>
      [...queryKeys.products.detail(id), 'formulation'] as const,
    classicalConcordance: (id: string | number) =>
      [...queryKeys.products.detail(id), 'classical-concordance'] as const,
    related: (id: string | number) => [...queryKeys.products.detail(id), 'related'] as const,
    search: (query: string) => [...queryKeys.products.all, 'search', query.trim().toLowerCase()] as const,
  },

  // AYUSH Regulatory Enforcement Cases & Violations
  cases: {
    all: ['cases'] as const,
    lists: () => [...queryKeys.cases.all, 'list'] as const,
    list: (filters?: CaseQueryFilters) =>
      [...queryKeys.cases.lists(), normalizeFilters(filters)] as const,
    details: () => [...queryKeys.cases.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.cases.details(), id] as const,
    timeline: (id: string) => [...queryKeys.cases.detail(id), 'timeline'] as const,
    documents: (id: string) => [...queryKeys.cases.detail(id), 'documents'] as const,
    inspectors: (id: string) => [...queryKeys.cases.detail(id), 'inspectors'] as const,
    auditTrail: (id: string) => [...queryKeys.cases.detail(id), 'audit'] as const,
  },

  // Statutory Licenses & Certifications (Schedule T, Rule 161)
  licenses: {
    all: ['licenses'] as const,
    lists: () => [...queryKeys.licenses.all, 'list'] as const,
    list: (filters?: LicenseQueryFilters) =>
      [...queryKeys.licenses.lists(), normalizeFilters(filters)] as const,
    details: () => [...queryKeys.licenses.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.licenses.details(), id] as const,
    renewals: (id: string) => [...queryKeys.licenses.detail(id), 'renewals'] as const,
    history: (id: string) => [...queryKeys.licenses.detail(id), 'history'] as const,
  },

  // Cart & Checkout
  cart: {
    all: ['cart'] as const,
    detail: () => [...queryKeys.cart.all, 'current'] as const,
    summary: () => [...queryKeys.cart.all, 'summary'] as const,
    taxes: () => [...queryKeys.cart.all, 'taxes'] as const,
  },

  // Wishlist
  wishlist: {
    all: ['wishlist'] as const,
    list: () => [...queryKeys.wishlist.all, 'items'] as const,
    check: (productId: string | number) =>
      [...queryKeys.wishlist.all, 'check', String(productId)] as const,
  },

  // Comparison Tray
  comparison: {
    all: ['comparison'] as const,
    list: () => [...queryKeys.comparison.all, 'items'] as const,
    check: (productId: string | number) =>
      [...queryKeys.comparison.all, 'check', String(productId)] as const,
  },

  // Orders & Fulfillment
  orders: {
    all: ['orders'] as const,
    lists: () => [...queryKeys.orders.all, 'list'] as const,
    list: (filters?: OrderQueryFilters) =>
      [...queryKeys.orders.lists(), normalizeFilters(filters)] as const,
    details: () => [...queryKeys.orders.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.orders.details(), id] as const,
    tracking: (id: string) => [...queryKeys.orders.detail(id), 'tracking'] as const,
    invoice: (id: string) => [...queryKeys.orders.detail(id), 'invoice'] as const,
  },

  // AYUSH Registered Practitioners & Consultations
  practitioners: {
    all: ['practitioners'] as const,
    lists: () => [...queryKeys.practitioners.all, 'list'] as const,
    list: (filters?: PractitionerQueryFilters) =>
      [...queryKeys.practitioners.lists(), normalizeFilters(filters)] as const,
    details: () => [...queryKeys.practitioners.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.practitioners.details(), id] as const,
    slots: (id: string, date: string) =>
      [...queryKeys.practitioners.detail(id), 'slots', date] as const,
  },

  // Multi-Tenant Organizations & Manufacturers
  organizations: {
    all: ['organizations'] as const,
    lists: () => [...queryKeys.organizations.all, 'list'] as const,
    list: (filters?: QueryPaginationFilters) =>
      [...queryKeys.organizations.lists(), normalizeFilters(filters)] as const,
    details: () => [...queryKeys.organizations.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.organizations.details(), id] as const,
    members: (id: string) => [...queryKeys.organizations.detail(id), 'members'] as const,
    stats: (id: string) => [...queryKeys.organizations.detail(id), 'stats'] as const,
  },

  // Analytics & Regulatory KPIs
  analytics: {
    all: ['analytics'] as const,
    dashboard: (timeframe = '30d') =>
      [...queryKeys.analytics.all, 'dashboard', timeframe] as const,
    kpis: (timeframe = '30d') =>
      [...queryKeys.analytics.all, 'kpis', timeframe] as const,
    complianceRate: () => [...queryKeys.analytics.all, 'compliance-rate'] as const,
    enforcementTrend: (months = 6) =>
      [...queryKeys.analytics.all, 'enforcement-trend', months] as const,
  },

  // Statutory Audit Logs
  audit: {
    all: ['audit'] as const,
    lists: () => [...queryKeys.audit.all, 'list'] as const,
    list: (filters?: AuditQueryFilters) =>
      [...queryKeys.audit.lists(), normalizeFilters(filters)] as const,
    detail: (id: string) => [...queryKeys.audit.all, 'detail', id] as const,
  },
} as const;

