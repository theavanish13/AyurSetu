"use client";

import * as React from "react";

export interface ShopToolbarProps {
  currentCount: number;
  totalCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortValue: string;
  onSortChange: (sort: string) => void;
}

export function ShopToolbar({
  currentCount,
  totalCount,
  searchQuery,
  onSearchChange,
  sortValue,
  onSortChange,
}: ShopToolbarProps) {
  return (
    <div className="toolbar">
      {/* Results Count */}
      <span className="muted" id="resCount">
        Showing {currentCount} of {totalCount} products
      </span>

      {/* Search & Sort Controls */}
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        {/* Inline Search Input */}
        <div
          className="h-search"
          style={{ display: "flex", width: 260, height: 42, alignItems: "center" }}
        >
          <input
            id="shopQ"
            type="search"
            placeholder="Search in shop"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search within marketplace products"
            style={{ width: "100%", height: "100%", border: "none", outline: "none", padding: "0 12px" }}
          />
        </div>

        {/* Sort Dropdown */}
        <select
          id="sort"
          aria-label="Sort products by criteria"
          value={sortValue}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="pop">Sort: Popularity</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rate">Customer Rating</option>
        </select>
      </div>
    </div>
  );
}

