import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const DEFAULT_RESERVATION_DURATION_MS = 15 * 60 * 1000; // 15 minutes
export const AYUSH_GST_RATE = 0.12; // 12% statutory AYUSH rate

export interface CartItem {
  id: string;
  productId: number | string;
  name: string;
  price: number;
  quantity: number;
  maxStock?: number;
  imageUrl?: string;
  scheduleE1?: boolean;
  batchNumber?: string;
  category?: string;
}

export type CartItemInput = Omit<CartItem, "id" | "quantity"> & {
  id?: string;
  quantity?: number;
};

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;
}

export interface CartState {
  // State
  items: CartItem[];
  isDrawerOpen: boolean;
  reservationExpiresAt: number | null; // Epoch ms timestamp

  // Aggregates
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;

  // Actions
  addItem: (item: CartItemInput, quantity?: number) => void;
  removeItem: (productId: number | string) => void;
  updateQuantity: (productId: number | string, quantity: number) => void;
  clearCart: () => void;
  setDrawerOpen: (open: boolean) => void;
  toggleDrawer: () => void;

  // 15-Minute Reservation Timer Mechanics
  startReservation: (durationMs?: number) => void;
  extendReservation: (durationMs?: number) => void;
  resetReservation: () => void;
  getRemainingReservationSeconds: () => number;
  isReservationExpired: () => boolean;
}

export function computeCartAggregates(items: CartItem[]): CartTotals {
  const itemCount = items.reduce((sum, it) => sum + it.quantity, 0);
  const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const tax = Math.round(subtotal * AYUSH_GST_RATE * 100) / 100;
  const total = Math.round((subtotal + tax) * 100) / 100;

  return { itemCount, subtotal, tax, total };
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      reservationExpiresAt: null,
      itemCount: 0,
      subtotal: 0,
      tax: 0,
      total: 0,

      addItem: (inputItem, quantity = 1) => {
        const currentItems = get().items;
        const targetId = String(inputItem.productId);
        const existing = currentItems.find((it) => String(it.productId) === targetId);

        let nextItems: CartItem[];
        if (existing) {
          const maxAllowed = existing.maxStock !== undefined ? existing.maxStock : Infinity;
          const newQty = Math.min(existing.quantity + quantity, maxAllowed);

          nextItems = currentItems.map((it) =>
            String(it.productId) === targetId ? { ...it, quantity: newQty } : it,
          );
        } else {
          const initialQty = inputItem.maxStock !== undefined
            ? Math.min(quantity, inputItem.maxStock)
            : quantity;

          const newItem: CartItem = {
            ...inputItem,
            id: inputItem.id || `cart-${targetId}-${Date.now()}`,
            quantity: initialQty,
          };
          nextItems = [...currentItems, newItem];
        }

        const totals = computeCartAggregates(nextItems);
        // Start or refresh 15-minute reservation timer on item addition
        const reservationExpiresAt = Date.now() + DEFAULT_RESERVATION_DURATION_MS;

        set({
          items: nextItems,
          reservationExpiresAt,
          ...totals,
        });
      },

      removeItem: (productId) => {
        const targetId = String(productId);
        const currentItems = get().items;
        const nextItems = currentItems.filter((it) => String(it.productId) !== targetId);
        const totals = computeCartAggregates(nextItems);

        // If cart is now empty, cancel the reservation timer
        const reservationExpiresAt = nextItems.length > 0 ? get().reservationExpiresAt : null;

        set({
          items: nextItems,
          reservationExpiresAt,
          ...totals,
        });
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const targetId = String(productId);
        const currentItems = get().items;
        const nextItems = currentItems.map((it) => {
          if (String(it.productId) === targetId) {
            const maxAllowed = it.maxStock !== undefined ? it.maxStock : Infinity;
            return { ...it, quantity: Math.min(quantity, maxAllowed) };
          }
          return it;
        });

        const totals = computeCartAggregates(nextItems);
        // Keep or refresh reservation timestamp
        const reservationExpiresAt = get().reservationExpiresAt || Date.now() + DEFAULT_RESERVATION_DURATION_MS;

        set({
          items: nextItems,
          reservationExpiresAt,
          ...totals,
        });
      },

      clearCart: () => {
        set({
          items: [],
          reservationExpiresAt: null,
          itemCount: 0,
          subtotal: 0,
          tax: 0,
          total: 0,
        });
      },

      setDrawerOpen: (open) => {
        set({ isDrawerOpen: open });
      },

      toggleDrawer: () => {
        set((state) => ({ isDrawerOpen: !state.isDrawerOpen }));
      },

      startReservation: (durationMs = DEFAULT_RESERVATION_DURATION_MS) => {
        set({ reservationExpiresAt: Date.now() + durationMs });
      },

      extendReservation: (durationMs = DEFAULT_RESERVATION_DURATION_MS) => {
        const currentExpires = get().reservationExpiresAt;
        const base = currentExpires && currentExpires > Date.now() ? currentExpires : Date.now();
        set({ reservationExpiresAt: base + durationMs });
      },

      resetReservation: () => {
        set({ reservationExpiresAt: null });
      },

      getRemainingReservationSeconds: () => {
        const expiresAt = get().reservationExpiresAt;
        if (!expiresAt) return 0;
        const remaining = Math.floor((expiresAt - Date.now()) / 1000);
        return Math.max(0, remaining);
      },

      isReservationExpired: () => {
        const expiresAt = get().reservationExpiresAt;
        if (!expiresAt) return false;
        return Date.now() > expiresAt;
      },
    }),
    {
      name: "ayursetu_cart",
      version: 1,
      storage: createJSONStorage(() =>
        typeof window !== "undefined"
          ? window.localStorage
          : {
              getItem: () => null,
              setItem: () => {},
              removeItem: () => {},
            },
      ),
      partialize: (state) => ({
        items: state.items,
        reservationExpiresAt: state.reservationExpiresAt,
        itemCount: state.itemCount,
        subtotal: state.subtotal,
        tax: state.tax,
        total: state.total,
      }),
    },
  ),
);
