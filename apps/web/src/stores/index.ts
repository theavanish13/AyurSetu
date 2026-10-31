/**
 * Centralized Zustand Client Stores for AyurSetu
 *
 * Implements lightweight, strongly-typed, persistent client state stores:
 * - useAuthStore: User session, active tenant ID, permissions, dual-token handling
 * - useCartStore: Cart items, quantities, 15-minute reservation timer, 12% AYUSH GST, drawer
 * - useCompareStore: Up to 3 selected products for side-by-side comparison modal
 * - useQuoteStore: Multi-item B2B RFQ quotation tray with target rates and Schedule T requirements
 * - useAppStore: Prototype UI state & backwards-compatible adapter
 */

export * from "./auth-store";
export * from "./cart-store";
export * from "./compare-store";
export * from "./quote-store";
export * from "./app-store";

