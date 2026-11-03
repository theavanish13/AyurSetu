"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";
import { useCartStore } from "@/stores/cart-store";
import { useUnifiedCart } from "@/lib/unified-cart";
import { formatINR } from "@/lib/checkout";

export function CartDrawer() {
  const appOpen = useAppStore((s) => s.isDrawerOpen);
  const setAppOpen = useAppStore((s) => s.setDrawerOpen);
  const shopOpen = useCartStore((s) => s.isDrawerOpen);
  const setShopOpen = useCartStore((s) => s.setDrawerOpen);
  const { lines, subtotal, setQty, remove } = useUnifiedCart();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const isOpen = appOpen || shopOpen;
  const close = () => {
    setAppOpen(false);
    setShopOpen(false);
  };

  return (
    <>
      {/* Overlay */}
      <div className={`overlay ${isOpen ? "show" : ""}`} id="overlay" onClick={close} />

      {/* Slide-out Drawer */}
      <aside className={`drawer ${isOpen ? "show" : ""}`} id="drawer" aria-label="Cart">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>Your Cart</h3>
          <button
            className="x"
            style={{ position: "static" }}
            id="drawerClose"
            aria-label="Close cart"
            onClick={close}
          >
            <Icon name="x" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="items" id="drawerItems">
          {lines.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 10px", color: "var(--mute)" }}>
              <Icon name="cart" style={{ width: "36px", height: "36px", margin: "0 auto 12px", opacity: 0.5 }} />
              <p>Your cart is empty.</p>
              <Link href="/shop" className="link" style={{ marginTop: "10px", display: "inline-block" }} onClick={close}>
                Start shopping <Icon name="arrow" />
              </Link>
            </div>
          ) : (
            lines.map((line) => (
              <div className="dline" key={line.key}>
                {line.image && <img src={line.image} alt={line.name} />}
                <div>
                  <b style={{ fontSize: "14px", display: "block", lineHeight: 1.25 }}>{line.name}</b>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                    <span style={{ fontSize: "12px", color: "var(--mute)" }}>{formatINR(line.price)} each</span>
                    <button
                      className="link"
                      style={{ fontSize: "12px", color: "var(--bad)" }}
                      onClick={() => remove(line)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                  <b style={{ fontSize: "14px" }}>{formatINR(line.price * line.qty)}</b>
                  <div className="qty" style={{ height: "30px" }}>
                    <button style={{ width: "24px" }} aria-label="Decrease quantity" onClick={() => setQty(line, line.qty - 1)}>
                      <Icon name="minus" style={{ width: "12px", height: "12px" }} />
                    </button>
                    <span style={{ minWidth: "22px", fontSize: "12px" }}>{line.qty}</span>
                    <button style={{ width: "24px" }} aria-label="Increase quantity" onClick={() => setQty(line, line.qty + 1)}>
                      <Icon name="plus" style={{ width: "12px", height: "12px" }} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer calculation */}
        <div className="sumrow total">
          <span>Subtotal</span>
          <span id="drawerTotal">{formatINR(subtotal)}</span>
        </div>
        <p className="muted" style={{ fontSize: "13px", margin: "6px 0 14px" }}>
          Shipping and taxes are calculated at checkout.
        </p>
        <Link
          className="btn btn-primary btn-block"
          href="/checkout"
          id="drawerGo"
          aria-disabled={lines.length === 0}
          onClick={close}
        >
          View Cart &amp; Checkout
        </Link>
      </aside>
    </>
  );
}
