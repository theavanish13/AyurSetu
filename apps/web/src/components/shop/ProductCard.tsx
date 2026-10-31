"use client";

import * as React from "react";
import Link from "next/link";
import { ShopProduct } from "@/lib/api/products";
import { useCartStore } from "@/stores/cart-store";
import { useCompareStore } from "@/stores/compare-store";

export interface ProductCardProps {
  product: ShopProduct;
  onQuickView?: (product: ShopProduct) => void;
  isWishlisted?: boolean;
  onToggleWishlist?: (productId: string | number) => void;
}

export function ProductCard({
  product,
  onQuickView,
  isWishlisted = false,
  onToggleWishlist,
}: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const setDrawerOpen = useCartStore((s) => s.setDrawerOpen);
  const isComparing = useCompareStore((s) => s.isComparing);
  const toggleCompare = useCompareStore((s) => s.toggleProduct);

  const isCompared = isComparing(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(
      {
        productId: product.id,
        name: product.title,
        price: product.price,
        maxStock: product.stockQuantity || 500,
        imageUrl: product.image,
        category: product.category,
      },
      1,
    );
    setDrawerOpen(true);
  };

  const handleCompareChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    toggleCompare({
      id: product.id,
      name: product.title,
      price: product.price,
      category: product.category,
      rating: product.rating,
      imageUrl: product.image,
      dosageForm: product.form,
      manufacturer: product.brand,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleWishlist) {
      onToggleWishlist(product.id);
    }
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) {
      onQuickView(product);
    }
  };

  // Full slug-based route URL
  const productUrl = `/shop/${product.categorySlug}/${product.slug}`;

  const fullStars = Math.min(5, Math.max(0, Math.round(product.rating || 0)));
  const emptyStars = 5 - fullStars;

  return (
    <article className="pcard">
      {/* Statutory Verified Seller Tag */}
      {product.isVerifiedSeller && (
        <span className="chip tag">
          <svg className="ic">
            <use href="#i-shield" />
          </svg>
          Verified seller
        </span>
      )}

      {/* Wishlist Toggle Button */}
      <button
        type="button"
        className={`wish ${isWishlisted ? "on" : ""}`}
        onClick={handleWishlist}
        aria-label={`Save ${product.title} to wishlist`}
      >
        <svg className="ic">
          <use href="#i-heart" />
        </svg>
      </button>

      {/* Product Image & Quick View Wrapper */}
      <div className="pimg-wrap">
        <Link href={productUrl} className="pimg">
          <img src={product.image} alt={product.title} loading="lazy" />
        </Link>
        <button
          type="button"
          className="qv"
          onClick={handleQuickView}
          aria-label={`Quick view ${product.title}`}
        >
          <svg className="ic">
            <use href="#i-search" />
          </svg>
          Quick view
        </button>
      </div>

      {/* Product Titles & Brand */}
      <Link href={productUrl} className="pname">
        {product.title}
      </Link>
      <div className="pbrand">
        {product.brand} · {product.size}
      </div>

      {/* Star Ratings */}
      <div className="stars">
        {"★".repeat(fullStars)}
        <span style={{ color: "#d7dcd6" }}>{"★".repeat(emptyStars)}</span>
        <i>
          {product.rating > 0 ? product.rating.toFixed(1) : "Unrated"} ({product.reviewCount})
        </i>
      </div>

      {/* Price Strip with MRP and Discount */}
      <div className="price">
        ₹{product.price.toLocaleString("en-IN")}
        {product.mrp > product.price && (
          <>
            <s>₹{product.mrp.toLocaleString("en-IN")}</s>
            <em>{product.discountPct}% off</em>
          </>
        )}
      </div>

      {/* Add to Cart CTA */}
      <button
        type="button"
        className="btn btn-primary btn-sm"
        onClick={handleAddToCart}
      >
        Add to Cart
      </button>

      {/* 3-way Compare Selection Checkbox */}
      <label className="cmp">
        <input
          type="checkbox"
          checked={isCompared}
          onChange={handleCompareChange}
          aria-label={`Compare ${product.title}`}
        />
        Compare
      </label>
    </article>
  );
}

