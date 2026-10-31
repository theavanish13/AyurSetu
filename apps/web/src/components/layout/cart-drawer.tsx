"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";
import { PRODUCTS, IMG } from "@/lib/prototype-data";

export function CartDrawer() {
  const {
    cart,
    isDrawerOpen,
    setDrawerOpen,
    removeFromCart,
    updateCartQty,
  } = useAppStore();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const cartEntries = Object.entries(cart)
    .map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === Number(id));
      return { product, qty };
    })
    .filter((entry): entry is { product: typeof PRODUCTS[0]; qty: number } => entry.product !== undefined);

  const subtotal = cartEntries.reduce(
    (total, item) => total + item.product.price * item.qty,
    0
  );

  return (
    <>
      {/* Overlay */}
      <div
        className={`overlay ${isDrawerOpen ? "show" : ""}`}
        id="overlay"
        onClick={() => setDrawerOpen(false)}
      />

      {/* Slide-out Drawer */}
      <aside
        className={`drawer ${isDrawerOpen ? "show" : ""}`}
        id="drawer"
        aria-label="Cart"
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3>Your Cart</h3>
          <button
            className="x"
            style={{ position: "static" }}
            id="drawerClose"
            aria-label="Close cart"
            onClick={() => setDrawerOpen(false)}
          >
            <Icon name="x" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="items" id="drawerItems">
          {cartEntries.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px 10px", color: "var(--mute)" }}>
              <Icon name="cart" style={{ width: "36px", height: "36px", margin: "0 auto 12px", opacity: 0.5 }} />
              <p>Your cart is empty.</p>
              <Link
                href="#shop"
                className="link"
                style={{ marginTop: "10px", display: "inline-block" }}
                onClick={() => setDrawerOpen(false)}
              >
                Start shopping <Icon name="arrow" />
              </Link>
            </div>
          ) : (
            cartEntries.map(({ product, qty }) => (
              <div className="dline" key={product.id}>
                {IMG[product.img] && (
                  <img src={IMG[product.img]} alt={product.name} />
                )}
                <div>
                  <b style={{ fontSize: "14px", display: "block", lineHeight: 1.25 }}>
                    {product.name}
                  </b>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                    <span style={{ fontSize: "12px", color: "var(--mute)" }}>
                      ₹{product.price} each
                    </span>
                    <button
                      className="link"
                      style={{ fontSize: "12px", color: "var(--bad)" }}
                      onClick={() => removeFromCart(product.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                  <b style={{ fontSize: "14px" }}>₹{(product.price * qty).toLocaleString("en-IN")}</b>
                  <div className="qty" style={{ height: "30px" }}>
                    <button
                      style={{ width: "24px" }}
                      aria-label="Decrease quantity"
                      onClick={() => updateCartQty(product.id, qty - 1)}
                    >
                      <Icon name="minus" style={{ width: "12px", height: "12px" }} />
                    </button>
                    <span style={{ minWidth: "22px", fontSize: "12px" }}>{qty}</span>
                    <button
                      style={{ width: "24px" }}
                      aria-label="Increase quantity"
                      onClick={() => updateCartQty(product.id, qty + 1)}
                    >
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
          <span id="drawerTotal">₹{subtotal.toLocaleString("en-IN")}</span>
        </div>
        <p className="muted" style={{ fontSize: "13px", margin: "6px 0 14px" }}>
          Shipping and taxes are calculated at checkout.
        </p>
        <Link
          className="btn btn-primary btn-block"
          href="#cart"
          id="drawerGo"
          onClick={() => setDrawerOpen(false)}
        >
          View Cart &amp; Checkout
        </Link>
      </aside>
    </>
  );
}

