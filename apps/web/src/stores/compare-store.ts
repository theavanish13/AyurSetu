import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const MAX_COMPARE_PRODUCTS = 3;

export interface CompareProduct {
  id: number | string;
  name: string;
  category?: string;
  dosha?: "Vata" | "Pitta" | "Kapha" | "Tridoshic" | string;
  price: number;
  rating?: number;
  imageUrl?: string;
  scheduleE1?: boolean;
  classicalSamhita?: string;
  verifiedLevel?: number;
  keyIngredients?: string[];
  indications?: string[];
  contraindications?: string[];
  dosageForm?: string;
  manufacturer?: string;
}

export interface CompareToggleResult {
  success: boolean;
  added: boolean;
  reason?: string;
}

export interface CompareState {
  // State
  products: CompareProduct[];
  isModalOpen: boolean;

  // Actions
  addProduct: (product: CompareProduct) => { success: boolean; reason?: string };
  removeProduct: (productId: number | string) => void;
  toggleProduct: (product: CompareProduct) => CompareToggleResult;
  clearComparison: () => void;
  setModalOpen: (open: boolean) => void;
  toggleModal: () => void;
  isComparing: (productId: number | string) => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      products: [],
      isModalOpen: false,

      addProduct: (product) => {
        const current = get().products;
        const targetId = String(product.id);
        const exists = current.some((p) => String(p.id) === targetId);

        if (exists) {
          return { success: true };
        }

        if (current.length >= MAX_COMPARE_PRODUCTS) {
          return {
            success: false,
            reason: `You can compare up to ${MAX_COMPARE_PRODUCTS} products at a time`,
          };
        }

        set({ products: [...current, product] });
        return { success: true };
      },

      removeProduct: (productId) => {
        const targetId = String(productId);
        const filtered = get().products.filter((p) => String(p.id) !== targetId);
        set({ products: filtered });
      },

      toggleProduct: (product) => {
        const current = get().products;
        const targetId = String(product.id);
        const exists = current.some((p) => String(p.id) === targetId);

        if (exists) {
          get().removeProduct(product.id);
          return { success: true, added: false };
        }

        if (current.length >= MAX_COMPARE_PRODUCTS) {
          return {
            success: false,
            added: false,
            reason: `You can compare up to ${MAX_COMPARE_PRODUCTS} products at a time`,
          };
        }

        set({ products: [...current, product] });
        return { success: true, added: true };
      },

      clearComparison: () => {
        set({ products: [], isModalOpen: false });
      },

      setModalOpen: (open) => {
        set({ isModalOpen: open });
      },

      toggleModal: () => {
        set((state) => ({ isModalOpen: !state.isModalOpen }));
      },

      isComparing: (productId) => {
        const targetId = String(productId);
        return get().products.some((p) => String(p.id) === targetId);
      },
    }),
    {
      name: "ayursetu_compare",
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
        products: state.products,
      }),
    },
  ),
);

