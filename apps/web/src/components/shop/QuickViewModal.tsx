"use client";

import * as React from "react";
import Link from "next/link";
import { ShopProduct } from "@/lib/api/products";
import { useCartStore } from "@/stores/cart-store";

export interface QuickViewModalProps {
  product: ShopProduct | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const addItem = useCartStore((s) => s.addItem);
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);
  const [qty, setQty] = React.useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    addItem(
      {
        productId: product.id,
        name: product.title,
        price: product.price,
        imageUrl: product.image,
        maxStock: product.stockQuantity || 500,
        category: product.category,
      },
      qty,
    );
    onClose();
    setDrawerOpen(true);
  };

  const productUrl = `/shop/${product.categorySlug}/${product.slug}`;

  return (
    <div
      className="modal-backdrop show"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15, 42, 30, 0.6)",
        zIndex: 999,
        display: "grid",
        placeItems: "center",
        padding: 16,
      }}
    >
      <div
        className="modal wide show"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: 16,
          padding: 28,
          maxWidth: 880,
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          boxShadow: "0 25px 50px -12px rgba(13, 61, 41, 0.25)",
        }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Quick View"
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            cursor: "pointer",
            background: "transparent",
            border: "none",
            color: "var(--mute)",
          }}
        >
          <svg className="ic" style={{ width: 22, height: 22 }}>
            <use href="#i-x" />
          </svg>
        </button>

        <div className="qv-grid">
          {/* Product Image */}
          <div className="qv-img">
            <img src={product.image} alt={product.title} />
          </div>

          {/* Product Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.isVerifiedSeller && (
                <span className="chip">
                  <svg className="ic">
                    <use href="#i-shield" />
                  </svg>
                  Verified seller
                </span>
              )}
              <span className="chip gold">
                <svg className="ic">
                  <use href="#i-badge" />
                </svg>
                Approved for listing*
              </span>
              <span className="chip blue">{product.type}</span>
            </div>

            <h2 style={{ fontSize: 26, margin: 0 }}>{product.title}</h2>
            <div className="muted" style={{ fontSize: 14 }}>
              by <b>{product.brand}</b> · {product.size}
            </div>

            <div className="stars">
              {"★".repeat(Math.round(product.rating || 0))}
              <span style={{ color: "#d7dcd6" }}>
                {"★".repeat(5 - Math.round(product.rating || 0))}
              </span>
              <i>
                {product.rating > 0 ? product.rating.toFixed(1) : "Unrated"} ({product.reviewCount})
              </i>
            </div>

            <div className="price" style={{ fontSize: 28, margin: "6px 0" }}>
              ₹{product.price.toLocaleString("en-IN")}
              {product.mrp > product.price && (
                <>
                  <s>₹{product.mrp.toLocaleString("en-IN")}</s>
                  <em>Save {product.discountPct}%</em>
                </>
              )}
            </div>

            <p className="muted" style={{ fontSize: 13.5 }}>
              Inclusive of all taxes · Sold and shipped by {product.brand}
            </p>

            {/* Quantity Stepper & Add to Cart */}
            <div className="buy-row" style={{ marginTop: 8 }}>
              <div className="qty">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <svg className="ic">
                    <use href="#i-minus" />
                  </svg>
                </button>
                <span id="qty">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  <svg className="ic">
                    <use href="#i-plus" />
                  </svg>
                </button>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={handleAddToCart}
              >
                <svg className="ic">
                  <use href="#i-cart" />
                </svg>
                Add to Cart
              </button>
            </div>

            {/* View Full Product Details Link */}
            <div style={{ marginTop: 12 }}>
              <Link href={productUrl} className="link" onClick={onClose} style={{ fontWeight: 600 }}>
                View full product specifications & certificates{" "}
                <svg className="ic">
                  <use href="#i-arrow" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

