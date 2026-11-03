import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { DeliveryMethod, PaymentMethod, PriceBreakdown } from "@/lib/checkout";

export type OrderStatus = "PLACED" | "ON_THE_WAY" | "DELIVERED" | "CANCELLED" | "RETURNED";

export interface PlacedOrder {
  orderNumber: string;
  placedAt: string;
  userId: string | null;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: "PENDING" | "PAY_ON_DELIVERY";
  delivery: DeliveryMethod;
  couponCode: string | null;
  contact: { name: string; email: string; phone: string };
  address: { line1: string; line2: string; city: string; state: string; pincode: string };
  gstin: string | null;
  notes: string | null;
  items: Array<{ productId: string | number; name: string; price: number; qty: number; image?: string }>;
  pricing: PriceBreakdown;
}

interface OrderState {
  orders: PlacedOrder[];
  addOrder: (order: PlacedOrder) => void;
}

export function generateOrderNumber() {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  return `AYU-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => set((s) => ({ orders: [order, ...s.orders] })),
    }),
    { name: "ayursetu_orders", storage: createJSONStorage(() => localStorage) },
  ),
);
