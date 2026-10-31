"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CategoryItem } from "@/lib/api/categories";

export interface ShopHeroProps {
  categories: CategoryItem[];
  selectedCategorySlug?: string;
  onSelectCategory?: (slug: string) => void;
  title?: string;
  lead?: string;
}

export function ShopHero({
  categories,
  selectedCategorySlug = "all",
  onSelectCategory,
  title = "Shop Ayurvedic Products",
  lead = "Authentic products from verified manufacturers. Retail orders delivered across India, with wholesale pricing for registered distributors.",
}: ShopHeroProps) {
  const router = useRouter();

  const handleChipClick = (slug: string) => {
    if (onSelectCategory) {
      onSelectCategory(slug);
    } else {
      if (slug === "all") {
        router.push("/shop");
      } else {
        router.push(`/shop/${slug}`);
      }
    }
  };

  const isAllActive = !selectedCategorySlug || selectedCategorySlug === "all";

  return (
    <section className="page-hero warm">
      <div className="wrap" style={{ gridTemplateColumns: "1fr", paddingBlock: 40 }}>
        <div className="ph-copy">
          {/* Breadcrumb Navigation */}
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            {selectedCategorySlug && selectedCategorySlug !== "all" ? (
              <>
                <Link href="/shop">Shop Products</Link>
                <span>/</span>
                <span>{categories.find((c) => c.slug === selectedCategorySlug)?.title || selectedCategorySlug}</span>
              </>
            ) : (
              <span>Shop Products</span>
            )}
          </nav>

          <h1 style={{ fontSize: "clamp(32px, 3.6vw, 44px)" }}>{title}</h1>
          <p className="lead">{lead}</p>

          {/* Horizontal Category Filter Pills */}
          <div className="chips-row" role="tablist" aria-label="Filter products by category">
            <button
              type="button"
              className={`chip-btn ${isAllActive ? "on" : ""}`}
              onClick={() => handleChipClick("all")}
              role="tab"
              aria-selected={isAllActive}
            >
              All
            </button>
            {categories.map((cat) => {
              const isActive = selectedCategorySlug === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`chip-btn ${isActive ? "on" : ""}`}
                  onClick={() => handleChipClick(cat.slug)}
                  role="tab"
                  aria-selected={isActive}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

