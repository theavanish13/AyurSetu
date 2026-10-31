import { create } from "zustand";
import { Product, PRODUCTS } from "../lib/prototype-data";

interface AppState {
  // Cart
  cart: Record<number, number>;
  addToCart: (productId: number, qty?: number) => void;
  removeFromCart: (productId: number) => void;
  updateCartQty: (productId: number, qty: number) => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;

  // Wishlist
  wishlist: number[];
  toggleWishlist: (productId: number) => void;

  // Compare
  compare: number[];
  toggleCompare: (productId: number) => void;
  removeFromCompare: (productId: number) => void;
  clearCompare: () => void;
  isCompareModalOpen: boolean;
  setCompareModalOpen: (open: boolean) => void;

  // Mobile Menu
  isMenuOpen: boolean;
  setMenuOpen: (open: boolean) => void;

  // Announcement Bar
  isAnnounceDismissed: boolean;
  dismissAnnounce: () => void;

  // Assistant
  isAssistantOpen: boolean;
  setAssistantOpen: (open: boolean) => void;
  chatMessages: { me: boolean; text: string; links?: [string, string][] }[];
  addChatMessage: (msg: { me: boolean; text: string; links?: [string, string][] }) => void;

  // Quick View Modal
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  // Booking Modal
  bookingTopic: string | null;
  setBookingTopic: (topic: string | null) => void;

  // Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
  hideToast: () => void;

  // Auth State
  isLoggedIn: boolean;
  setIsLoggedIn: (logged: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  cart: {},
  addToCart: (productId, qty = 1) => {
    const current = get().cart;
    const newQty = (current[productId] || 0) + qty;
    const updated = { ...current, [productId]: newQty };
    set({ cart: updated });

    const p = PRODUCTS.find((x) => x.id === productId);
    if (p) {
      get().showToast(`${p.name} added to cart`);
    }
  },
  removeFromCart: (productId) => {
    const current = { ...get().cart };
    delete current[productId];
    set({ cart: current });
  },
  updateCartQty: (productId, qty) => {
    if (qty <= 0) {
      get().removeFromCart(productId);
    } else {
      set({ cart: { ...get().cart, [productId]: qty } });
    }
  },
  clearCart: () => set({ cart: {} }),
  isDrawerOpen: false,
  setDrawerOpen: (open) => set({ isDrawerOpen: open }),

  wishlist: [],
  toggleWishlist: (productId) => {
    const current = get().wishlist;
    const exists = current.includes(productId);
    const updated = exists
      ? current.filter((id) => id !== productId)
      : [...current, productId];
    set({ wishlist: updated });

    const p = PRODUCTS.find((x) => x.id === productId);
    if (p) {
      get().showToast(
        exists ? `${p.name} removed from wishlist` : `${p.name} added to wishlist`
      );
    }
  },

  compare: [],
  toggleCompare: (productId) => {
    const current = get().compare;
    if (current.includes(productId)) {
      set({ compare: current.filter((id) => id !== productId) });
    } else {
      if (current.length >= 3) {
        get().showToast("You can compare up to 3 products at a time");
        return;
      }
      set({ compare: [...current, productId] });
    }
  },
  removeFromCompare: (productId) =>
    set({ compare: get().compare.filter((id) => id !== productId) }),
  clearCompare: () => set({ compare: [] }),
  isCompareModalOpen: false,
  setCompareModalOpen: (open) => set({ isCompareModalOpen: open }),

  isMenuOpen: false,
  setMenuOpen: (open) => set({ isMenuOpen: open }),

  isAnnounceDismissed: false,
  dismissAnnounce: () => set({ isAnnounceDismissed: true }),

  isAssistantOpen: false,
  setAssistantOpen: (open) => set({ isAssistantOpen: open }),
  chatMessages: [
    {
      me: false,
      text: "Namaste! I’m the AyurSetu assistant. Ask about licensing, orders, selling or wholesale.",
      links: [
        ["Licence process", "?licence"],
        ["Track my order", "?track order"],
        ["Become a seller", "?seller"],
        ["Talk to a person", "?talk"],
      ],
    },
  ],
  addChatMessage: (msg) =>
    set({ chatMessages: [...get().chatMessages, msg] }),

  quickViewProduct: null,
  setQuickViewProduct: (product) => set({ quickViewProduct: product }),

  bookingTopic: null,
  setBookingTopic: (topic) => set({ bookingTopic: topic }),

  toastMessage: null,
  showToast: (msg) => {
    set({ toastMessage: msg });
    setTimeout(() => {
      if (get().toastMessage === msg) {
        set({ toastMessage: null });
      }
    }, 2400);
  },
  hideToast: () => set({ toastMessage: null }),

  isLoggedIn: false,
  setIsLoggedIn: (logged) => set({ isLoggedIn: logged }),
}));

