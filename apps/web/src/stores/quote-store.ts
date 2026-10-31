import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface QuoteItem {
  id: string;
  productId: number | string;
  name: string;
  packagingSize: string; // e.g. "50kg Bulk Drum", "5000 units 60-capsule bottles"
  requiredQuantity: number;
  targetUnitRate?: number; // Target INR per bulk unit
  estimatedDeliveryWeeks?: number;
  notes?: string;
  gmpComplianceRequired: boolean; // Statutory AYUSH Schedule T compliance
  itemTotal: number; // requiredQuantity * (targetUnitRate || 0)
}

export type QuoteItemInput = Omit<QuoteItem, "id" | "itemTotal"> & {
  id?: string;
  itemTotal?: number;
};

export interface QuoteTrayTotals {
  totalQuantity: number;
  totalTargetValue: number;
  itemCount: number;
}

export interface QuoteState {
  // State
  items: QuoteItem[];
  targetOrganizationId: string | null;
  targetOrganizationName: string | null;
  deliveryPincode: string;
  specialRequirements: string;
  isTrayOpen: boolean;

  // Aggregates
  totalQuantity: number;
  totalTargetValue: number;
  itemCount: number;

  // Actions
  addQuoteItem: (item: QuoteItemInput) => void;
  removeQuoteItem: (productId: number | string) => void;
  updateQuoteItem: (productId: number | string, updates: Partial<QuoteItemInput>) => void;
  clearQuoteTray: () => void;
  setTargetOrganization: (orgId: string | null, orgName?: string | null) => void;
  setDeliveryPincode: (pincode: string) => void;
  setSpecialRequirements: (requirements: string) => void;
  setTrayOpen: (open: boolean) => void;
  toggleTray: () => void;
  hasItem: (productId: number | string) => boolean;
}

export function computeQuoteTotals(items: QuoteItem[]): QuoteTrayTotals {
  const itemCount = items.length;
  const totalQuantity = items.reduce((sum, it) => sum + it.requiredQuantity, 0);
  const totalTargetValue = items.reduce((sum, it) => sum + it.itemTotal, 0);

  return { itemCount, totalQuantity, totalTargetValue };
}

export const useQuoteStore = create<QuoteState>()(
  persist(
    (set, get) => ({
      items: [],
      targetOrganizationId: null,
      targetOrganizationName: null,
      deliveryPincode: "",
      specialRequirements: "",
      isTrayOpen: false,
      totalQuantity: 0,
      totalTargetValue: 0,
      itemCount: 0,

      addQuoteItem: (input) => {
        const current = get().items;
        const targetId = String(input.productId);
        const existing = current.find((it) => String(it.productId) === targetId);

        let nextItems: QuoteItem[];
        if (existing) {
          const newQty = existing.requiredQuantity + input.requiredQuantity;
          const rate = input.targetUnitRate !== undefined ? input.targetUnitRate : existing.targetUnitRate;
          const itemTotal = (rate || 0) * newQty;

          nextItems = current.map((it) =>
            String(it.productId) === targetId
              ? {
                  ...it,
                  ...input,
                  requiredQuantity: newQty,
                  targetUnitRate: rate,
                  itemTotal,
                }
              : it,
          );
        } else {
          const rate = input.targetUnitRate || 0;
          const itemTotal = rate * input.requiredQuantity;
          const newItem: QuoteItem = {
            ...input,
            id: input.id || `quote-${targetId}-${Date.now()}`,
            targetUnitRate: input.targetUnitRate,
            itemTotal,
          };
          nextItems = [...current, newItem];
        }

        const totals = computeQuoteTotals(nextItems);
        set({ items: nextItems, ...totals });
      },

      removeQuoteItem: (productId) => {
        const targetId = String(productId);
        const nextItems = get().items.filter((it) => String(it.productId) !== targetId);
        const totals = computeQuoteTotals(nextItems);
        set({ items: nextItems, ...totals });
      },

      updateQuoteItem: (productId, updates) => {
        const targetId = String(productId);
        const nextItems = get().items.map((it) => {
          if (String(it.productId) === targetId) {
            const nextQty = updates.requiredQuantity !== undefined ? updates.requiredQuantity : it.requiredQuantity;
            const nextRate = updates.targetUnitRate !== undefined ? updates.targetUnitRate : it.targetUnitRate;
            const itemTotal = (nextRate || 0) * nextQty;

            return {
              ...it,
              ...updates,
              requiredQuantity: nextQty,
              targetUnitRate: nextRate,
              itemTotal,
            };
          }
          return it;
        });

        const totals = computeQuoteTotals(nextItems);
        set({ items: nextItems, ...totals });
      },

      clearQuoteTray: () => {
        set({
          items: [],
          targetOrganizationId: null,
          targetOrganizationName: null,
          deliveryPincode: "",
          specialRequirements: "",
          totalQuantity: 0,
          totalTargetValue: 0,
          itemCount: 0,
        });
      },

      setTargetOrganization: (orgId, orgName = null) => {
        set({ targetOrganizationId: orgId, targetOrganizationName: orgName });
      },

      setDeliveryPincode: (pincode) => {
        set({ deliveryPincode: pincode });
      },

      setSpecialRequirements: (requirements) => {
        set({ specialRequirements: requirements });
      },

      setTrayOpen: (open) => {
        set({ isTrayOpen: open });
      },

      toggleTray: () => {
        set((state) => ({ isTrayOpen: !state.isTrayOpen }));
      },

      hasItem: (productId) => {
        const targetId = String(productId);
        return get().items.some((it) => String(it.productId) === targetId);
      },
    }),
    {
      name: "ayursetu_rfq_quote",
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
        targetOrganizationId: state.targetOrganizationId,
        targetOrganizationName: state.targetOrganizationName,
        deliveryPincode: state.deliveryPincode,
        specialRequirements: state.specialRequirements,
        totalQuantity: state.totalQuantity,
        totalTargetValue: state.totalTargetValue,
        itemCount: state.itemCount,
      }),
    },
  ),
);

