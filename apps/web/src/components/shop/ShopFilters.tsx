"use client";

import * as React from "react";
import Link from "next/link";
import { CategoryItem } from "@/lib/api/categories";

export interface ShopFilterState {
  categorySlugs: Set<string>;
  forms: Set<string>;
  minPrice: string;
  maxPrice: string;
  verifiedOnly: boolean;
}

export interface ShopFiltersProps {
  categories: CategoryItem[];
  availableForms?: string[];
  filterState: ShopFilterState;
  onFilterChange: (nextState: ShopFilterState) => void;
  onReset: () => void;
}

export function ShopFilters({
  categories,
  availableForms = ["Capsule", "Tablet", "Oil", "Powder", "Cream", "Gel", "Balm", "Paste", "Granules", "Kit"],
  filterState,
  onFilterChange,
  onReset,
}: ShopFiltersProps) {
  const handleCategoryToggle = (slug: string) => {
    const nextSet = new Set(filterState.categorySlugs);
    if (nextSet.has(slug)) {
      nextSet.delete(slug);
    } else {
      nextSet.add(slug);
    }
    onFilterChange({
      ...filterState,
      categorySlugs: nextSet,
    });
  };

  const handleFormToggle = (form: string) => {
    const nextSet = new Set(filterState.forms);
    if (nextSet.has(form)) {
      nextSet.delete(form);
    } else {
      nextSet.add(form);
    }
    onFilterChange({
      ...filterState,
      forms: nextSet,
    });
  };

  const handlePriceChange = (field: "minPrice" | "maxPrice", value: string) => {
    const cleanNum = value.replace(/\D/g, "");
    onFilterChange({
      ...filterState,
      [field]: cleanNum,
    });
  };

  const handleVerifiedToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({
      ...filterState,
      verifiedOnly: e.target.checked,
    });
  };

  return (
    <aside className="filters" aria-label="Product filters">
      {/* Filter Header & Reset Trigger */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <b style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <svg className="ic">
            <use href="#i-filter" />
          </svg>
          Filters
        </b>
        <button type="button" className="link" onClick={onReset} style={{ cursor: "pointer" }}>
          Reset
        </button>
      </div>

      {/* Category Checkboxes */}
      <h4>Category</h4>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {categories.map((cat) => {
          const isChecked = filterState.categorySlugs.has(cat.slug);
          return (
            <label key={cat.id} className="check">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => handleCategoryToggle(cat.slug)}
              />
              {cat.title}
            </label>
          );
        })}
      </div>

      {/* Price Range (₹) */}
      <h4>Price (₹)</h4>
      <div className="range">
        <input
          type="text"
          inputMode="numeric"
          placeholder="Min"
          value={filterState.minPrice}
          onChange={(e) => handlePriceChange("minPrice", e.target.value)}
          aria-label="Minimum price in Rupees"
        />
        <span>–</span>
        <input
          type="text"
          inputMode="numeric"
          placeholder="Max"
          value={filterState.maxPrice}
          onChange={(e) => handlePriceChange("maxPrice", e.target.value)}
          aria-label="Maximum price in Rupees"
        />
      </div>

      {/* Dosage Form Checkboxes */}
      <h4>Form</h4>
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {availableForms.map((form) => {
          const isChecked = filterState.forms.has(form);
          return (
            <label key={form} className="check">
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => handleFormToggle(form)}
              />
              {form}
            </label>
          );
        })}
      </div>

      {/* Seller Verification Flag */}
      <h4>Seller</h4>
      <label className="check">
        <input
          type="checkbox"
          checked={filterState.verifiedOnly}
          onChange={handleVerifiedToggle}
        />
        Verified sellers only
      </label>

      {/* Wholesale Commercial Notice */}
      <div className="notice green" style={{ marginTop: 14 }}>
        <svg className="ic">
          <use href="#i-truck" />
        </svg>
        <span>
          Buying for a store?{" "}
          <Link href="/distributors" className="link">
            See wholesale pricing
          </Link>
        </span>
      </div>
    </aside>
  );
}

