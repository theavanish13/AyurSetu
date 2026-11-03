"use client";

import { useMemo } from "react";
import { useAppStore } from "@/stores/app-store";
import { useCartStore } from "@/stores/cart-store";
import { IMG, PRODUCTS } from "@/lib/prototype-data";

/**
 * The storefront currently has two cart stores: the home/prototype catalogue writes to
 * useAppStore, while the live shop writes to useCartStore. This presents both as one list.
 */
export interface CartLine {
  key: string;
  source: "app" | "shop";
  productId: number | string;
  name: string;
  price: number;
  qty: number;
  image?: string;
  category?: string;
  maxStock?: number;
}

export function useUnifiedCart() {
  const appCart = useAppStore((s) => s.cart);
  const appUpdate = useAppStore((s) => s.updateCartQty);
  const appRemove = useAppStore((s) => s.removeFromCart);
  const appClear = useAppStore((s) => s.clearCart);
  const shopItems = useCartStore((s) => s.items);
  const shopUpdate = useCartStore((s) => s.updateQuantity);
  const shopRemove = useCartStore((s) => s.removeItem);
  const shopClear = useCartStore((s) => s.clearCart);

  const lines = useMemo<CartLine[]>(() => {
    const fromApp: CartLine[] = Object.entries(appCart).flatMap(([id, qty]) => {
      const p = PRODUCTS.find((x) => x.id === Number(id));
      return p
        ? [{ key: `app-${p.id}`, source: "app" as const, productId: p.id, name: p.name, price: p.price, qty, image: IMG[p.img], category: p.cat }]
        : [];
    });
    const fromShop: CartLine[] = shopItems.map((it) => ({
      key: `shop-${it.productId}`,
      source: "shop" as const,
      productId: it.productId,
      name: it.name,
      price: it.price,
      qty: it.quantity,
      image: it.imageUrl,
      category: it.category,
      maxStock: it.maxStock,
    }));
    return [...fromShop, ...fromApp];
  }, [appCart, shopItems]);

  const setQty = (line: CartLine, qty: number) => {
    const next = line.maxStock ? Math.min(qty, line.maxStock) : qty;
    if (line.source === "app") appUpdate(Number(line.productId), next);
    else shopUpdate(line.productId, next);
  };
  const remove = (line: CartLine) => {
    if (line.source === "app") appRemove(Number(line.productId));
    else shopRemove(line.productId);
  };
  const clear = () => {
    appClear();
    shopClear();
  };

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);

  return { lines, count, subtotal, setQty, remove, clear };
}
