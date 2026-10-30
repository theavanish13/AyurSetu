# AyurSetu Architecture – Public Web Frontend (Next.js 16) Blueprint

**Document ID:** `AYU-ARCH-FE-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-004`  
**Standard:** Enterprise Next.js 16 App Router (React 19 / Tailwind CSS 4 / shadcn/ui / TanStack Query v5 / Zustand)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html`  

---

## 1. Executive Summary & Design Scope

The Public Web Application (`apps/web`) serves as the primary digital interface for retail Ayurvedic consumers, registered clinic Vaidyas, licensed manufacturers, brand owners, and wholesale distributors. Built on **Next.js 16 App Router** and **React 19**, the architecture balances lightning-fast Server-Side Rendering (SSR) for SEO-indexed product discovery with rich, responsive client interactivity for statutory wizards, 3-way product comparison, multi-item quote building, and order tracking.

---

## 2. Server Components (RSC) vs. Client Components (RCC) Boundary Demarcation

To maximize performance, minimize initial JavaScript bundle delivery, and ensure Core Web Vitals compliance (LCP < 2.0s, CLS < 0.05), the application enforces a strict component demarcation pattern:

```mermaid
graph TD
    subgraph RSC["React Server Components (RSC) - Zero Client JS"]
        Layout["Root & Sub-Layouts<br/>(Header, Footer, Navigation)"]
        CatalogPage["Catalogue Page<br/>(SSR Data Fetching)"]
        PDPPage["Product Detail Page<br/>(Botanical Specs & Citations)"]
        StaticPages["Statutory Guides & Knowledge<br/>(Pharmacopeia, Rules)"]
    end

    subgraph RCC["Client Components ('use client') - Interactive Leaves"]
        CompareTray["CompareTray & Modal<br/>(Zustand useCompareStore)"]
        CartDrawer["CartDrawer & 15m Lock Timer<br/>(Zustand useCartStore)"]
        QuoteTray["st.quote RFQ Tray<br/>(Zustand useQuoteStore)"]
        SellerWizard["5-Step Seller Wizard<br/>(React Hook Form + Zod)"]
        FeeWidget["Fee Estimator & Checker<br/>(Dynamic Math & State)"]
        CheckoutForm["Checkout & Razorpay Modal<br/>(Payment SDK Gateway)"]
    end

    CatalogPage --> CompareTray
    CatalogPage --> CartDrawer
    PDPPage --> CompareTray
    PDPPage --> CartDrawer
    Layout --> QuoteTray
```

### 2.1 Demarcation Rules:
1. **Default to Server Components (RSC):**
   * All pages (`page.tsx`), layouts (`layout.tsx`), and static presentation cards are Server Components.
   * Server Components fetch data directly from backend REST endpoints during SSR, injecting SEO metadata and HTML directly into the response.
2. **Push Client Interactivity to Leaf Components:**
   * `'use client'` is reserved strictly for interactive leaves requiring browser APIs, React state (`useState`, `useReducer`), event listeners, or Zustand stores.
3. **Data Passing via Props:**
   * Server Components pass serialized server-rendered data down to Client Components as read-only props, preventing client-side data fetching waterfalls.

---

## 3. URL Route Tree & File System Mapping

The file-system routing structure inside `apps/web/src/app/` is partitioned into distinct route groups:

```
apps/web/src/app/
├── (public)/                               <-- Public SEO-Indexed Route Group
│   ├── page.tsx                            <-- Homepage (Hero, 8 Categories, Trust Badges)
│   ├── layout.tsx                          <-- Public Shell Layout (MegaMenu, Footer)
│   ├── catalogue/
│   │   ├── page.tsx                        <-- Global Faceted Product Discovery
│   │   └── [categorySlug]/
│   │       └── page.tsx                    <-- Category Catalogue (e.g. /catalogue/medicated-oils)
│   ├── products/
│   │   └── [productSlug]/
│   │       └── page.tsx                    <-- Compliant PDP (Citations, Latin Actives, COA)
│   ├── regulatory/
│   │   ├── services/
│   │   │   ├── page.tsx                    <-- 6 Core Regulatory Services Directory
│   │   │   └── [serviceCode]/page.tsx      <-- Specific Service Guide (e.g. /services/mfg)
│   │   ├── fee-estimator/page.tsx          <-- Dynamic Fee Calculation Engine
│   │   └── classification-checker/page.tsx <-- 4-Question Diagnostic Tool
│   ├── b2b/
│   │   ├── wholesale/page.tsx              <-- Gated Wholesale Catalogue & MOQ Tiers
│   │   └── rfq/
│   │       ├── create/page.tsx             <-- Multi-Item Quote Tender Submission
│   │       └── compare/page.tsx            <-- Supplier Quotation Comparison Matrix
│   └── knowledge/                          <-- Pharmacopeia & Statutory Circulars
│
├── (auth)/                                 <-- Authentication Route Group
│   ├── layout.tsx                          <-- Minimal Clean Layout (Centered Cards)
│   ├── login/page.tsx                      <-- Email/Phone + Password Login
│   ├── register/page.tsx                   <-- Self-Registration (Customer / Seller)
│   ├── verify-otp/page.tsx                 <-- 6-Digit OTP Verification Modal
│   ├── forgot-password/page.tsx            <-- Password Recovery Trigger
│   └── reset-password/page.tsx             <-- Password Reset Handler
│
├── (seller)/                               <-- Seller Workspace Route Group
│   ├── layout.tsx                          <-- Seller Layout (Sidebar Navigation)
│   ├── onboarding/page.tsx                 <-- 5-Step Progressive Seller Wizard
│   ├── dashboard/page.tsx                  <-- Seller Performance & Revenue KPIs
│   ├── products/
│   │   ├── page.tsx                        <-- Active SKUs List & Verification Levels
│   │   └── new/page.tsx                    <-- Product Listing Creation Wizard
│   ├── orders/page.tsx                     <-- B2C/B2B Orders Fulfillment Desk
│   └── vault/page.tsx                      <-- Document Vault & License Replacement
│
└── (account)/                              <-- Customer & Client Portal Route Group
    ├── layout.tsx                          <-- Account Layout with Profile Navigation
    ├── profile/page.tsx                    <-- Personal Info, Addresses, GSTIN Details
    ├── orders/
    │   ├── page.tsx                        <-- Order History
    │   └── [orderId]/page.tsx              <-- 5-Stage Order Tracking Stepper
    ├── cases/
    │   ├── page.tsx                        <-- Active Regulatory Consultations List
    │   └── [caseId]/page.tsx               <-- 10-Stage Case Stepper & Consultant Desk
    └── wishlist/page.tsx                   <-- Saved Ayurvedic Formulations
```

---

## 4. SEO, OpenGraph & Schema.org JSON-LD Architecture

To achieve market dominance in Ayurvedic search intent, `apps/web` implements dynamic metadata and structured data generation:

### 4.1 Dynamic Next.js Metadata Generation (`generateMetadata`)
Each Product Detail Page generates bespoke OpenGraph, Twitter, and canonical metadata:

```typescript
// apps/web/src/app/(public)/products/[productSlug]/page.tsx
export async function generateMetadata({ params }: { params: { productSlug: string } }): Promise<Metadata> {
  const product = await getProductBySlug(params.productSlug);
  if (!product) return { title: 'Product Not Found | AyurSetu' };

  return {
    title: `${product.title} (${product.ayurvedicName}) | Authentic AYUSH Marketplace`,
    description: `Buy authentic ${product.title} formulated according to ${product.classicalReference}. Verified Level ${product.verifiedLevel} manufacturer with NABL batch test COA.`,
    alternates: { canonical: `https://ayursetu.in/products/${params.productSlug}` },
    openGraph: {
      title: `${product.title} - Certified Ayurvedic Formulation`,
      description: product.description,
      images: [{ url: product.thumbnailUrl, width: 1200, height: 630, alt: product.title }],
      type: 'website',
      siteName: 'AyurSetu',
    },
  };
}
```

### 4.2 Schema.org JSON-LD Structured Data
Products embed `Product`, `MedicalWebPage`, and `Brand` schemas directly into the HTML:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Ashwagandha Ghan Satva 500mg",
  "alternateName": "Withania somnifera Extract",
  "image": "https://cdn.ayursetu.in/products/ashwa-500.jpg",
  "description": "Standardized withanolide extract formulated according to Ayurvedic Pharmacopoeia of India.",
  "sku": "AS-ASH-500-60T",
  "brand": {
    "@type": "Brand",
    "name": "Kerala Ayurveda Works"
  },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "INR",
    "price": "349.00",
    "priceValidUntil": "2027-12-31",
    "availability": "https://schema.org/InStock",
    "seller": {
      "@type": "Organization",
      "name": "Kerala Ayurveda Works",
      "award": "Level 3 AYUSH State Licensed Facility (Form 25D)"
    }
  }
}
</script>
```

---

## 5. TanStack Query (React Query v5) Caching & Hydration Strategy

`apps/web` leverages TanStack Query for client-side state caching, prefetching, and optimistic updates.

```mermaid
sequenceDiagram
    autonumber
    actor Browser as User Browser
    participant RSC as Next.js Server (RSC Page)
    participant API as NestJS Backend API
    participant ClientQC as TanStack Query Client

    Browser->>RSC: Requests /products/brahmi-ghrita
    RSC->>RSC: Create queryClient = new QueryClient()
    RSC->>API: Prefetch: await queryClient.prefetchQuery(['products', 'brahmi-ghrita'])
    API-->>RSC: Delivers Product Entity
    RSC->>RSC: Dehydrate: dehydratedState = dehydrate(queryClient)
    RSC-->>Browser: Sends Pre-rendered HTML + HydrationBoundary(state)
    Browser->>ClientQC: Hydrates state into browser queryClient
    Note over Browser,ClientQC: Page rendered instantly with ZERO client network requests!
```

### 5.1 Query Key Factory Architecture:
```typescript
// apps/web/src/lib/query-keys.ts
export const queryKeys = {
  products: {
    all: ['products'] as const,
    list: (filters: Record<string, any>) => [...queryKeys.products.all, 'list', filters] as const,
    detail: (slug: string) => [...queryKeys.products.all, 'detail', slug] as const,
    comparison: (ids: string[]) => [...queryKeys.products.all, 'comparison', ids] as const,
  },
  regulatory: {
    all: ['regulatory'] as const,
    cases: () => [...queryKeys.regulatory.all, 'cases'] as const,
    caseDetail: (id: string) => [...queryKeys.regulatory.all, 'case', id] as const,
    estimate: (dto: any) => [...queryKeys.regulatory.all, 'estimate', dto] as const,
  },
  cart: {
    root: ['cart'] as const,
  },
  orders: {
    all: ['orders'] as const,
    tracking: (id: string) => [...queryKeys.orders.all, 'tracking', id] as const,
  },
};
```

### 5.2 Optimistic Mutation Pattern (Cart Quantity Update):
```typescript
export function useUpdateCartQuantity() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, quantity }: { productId: string; quantity: number }) =>
      apiClient.patch('/cart/items', { productId, quantity }),
    onMutate: async ({ productId, quantity }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cart.root });
      const previousCart = queryClient.getQueryData(queryKeys.cart.root);
      
      // Optimistically update client UI cache
      queryClient.setQueryData(queryKeys.cart.root, (old: any) => ({
        ...old,
        items: old.items.map((item: any) =>
          item.productId === productId ? { ...item, quantity } : item
        ),
      }));
      return { previousCart };
    },
    onError: (_err, _vars, context) => {
      // Rollback to previous state on failure
      if (context?.previousCart) {
        queryClient.setQueryData(queryKeys.cart.root, context.previousCart);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.cart.root });
    },
  });
}
```

---

## 6. Client-Side Zustand State Stores Architecture

For UI state that spans multiple routes and components without belonging to server database queries, Zustand stores are implemented:

```mermaid
graph TD
    subgraph Zustand["Zustand Client Stores (apps/web/src/stores/)"]
        AuthStore["useAuthStore<br/>- User Identity & Roles<br/>- Active Tenant ID<br/>- Permissions List"]
        CartStore["useCartStore<br/>- Local Cart Items<br/>- 15m Reservation Timer<br/>- Drawer Open/Close State"]
        CompareStore["useCompareStore<br/>- Up to 3 Selected SKUs<br/>- Compare Modal Visibility"]
        QuoteStore["useQuoteStore (st.quote)<br/>- Multi-Item RFQ Compilation<br/>- Target Rates & Quantities"]
    end

    subgraph UIComponents["Consuming React Components"]
        Header["Header MegaMenu & Badges"]
        FlyoutCart["CartDrawer Flyout"]
        BottomTray["CompareTray Docked Bar"]
        RFQDrawer["RFQ QuoteTray Drawer"]
    end

    AuthStore --> Header
    CartStore --> FlyoutCart
    CartStore --> Header
    CompareStore --> BottomTray
    QuoteStore --> RFQDrawer
```

### 6.1 Store Specifications:

| Store Name | Primary State Properties | Persistence | Key Prototype Feature Supported |
| :--- | :--- | :--- | :--- |
| **`useAuthStore`** | `user`, `activeOrgId`, `permissions[]`, `isAuthenticated` | `localStorage` (non-sensitive profile only) | Multi-tenant organization switching and `<Gatekeeper>` permission evaluation. |
| **`useCartStore`** | `items[]`, `reservationExpiresAt`, `isDrawerOpen` | `localStorage` | Flyout shopping cart drawer and active 15:00 countdown timer. |
| **`useCompareStore`** | `selectedProducts[]` (max 3), `isModalOpen` | `sessionStorage` | Persistent bottom comparison tray and side-by-side 3-way modal. |
| **`useQuoteStore`** | `quoteItems[]` (`st.quote`), `targetDeliveryDate` | `localStorage` | Multi-item B2B RFQ builder tray with custom volume inputs. |

