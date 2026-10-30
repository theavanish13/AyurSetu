export const API_ENDPOINTS = {
  HEALTH: "/health",
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    REFRESH: "/auth/refresh",
    ME: "/auth/me",
    LOGOUT: "/auth/logout",
  },
  REGULATORY: {
    CASES: "/regulatory/cases",
    SERVICES: "/regulatory/services",
    DOCUMENTS: "/regulatory/documents",
  },
  MARKETPLACE: {
    PRODUCTS: "/products",
    CATEGORIES: "/categories",
    ORDERS: "/orders",
    CART: "/cart",
    WISHLIST: "/wishlist",
  },
  ORGANIZATIONS: {
    BASE: "/organizations",
    MANUFACTURERS: "/manufacturers",
    DISTRIBUTORS: "/distributors",
  },
  ADMIN: {
    USERS: "/admin/users",
    AUDIT: "/admin/audit",
    METRICS: "/admin/metrics",
  },
} as const;
