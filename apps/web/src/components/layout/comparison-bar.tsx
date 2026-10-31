"use client";

import React, { useEffect, useState } from "react";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";
import { PRODUCTS, IMG } from "@/lib/prototype-data";

export function ComparisonBar() {
  const { compare, removeFromCompare, clearCompare, setCompareModalOpen } =
    useAppStore();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted || compare.length === 0) return null;

  const compareProducts = compare
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is typeof PRODUCTS[0] => p !== undefined);

  const slotsNeeded = Math.max(0, 3 - compareProducts.length);

  return (
    <div className="cmp-bar" id="cmpBar">
      <div className="cmp-thumbs">
        {compareProducts.map((p) => (
          <div className="cmp-t" key={p.id}>
            {IMG[p.img] && <img src={IMG[p.img]} alt={p.name} />}
            <button
              aria-label={`Remove ${p.name} from comparison`}
              onClick={() => removeFromCompare(p.id)}
            >
              <Icon name="x" />
            </button>
          </div>
        ))}

        {Array.from({ length: slotsNeeded }).map((_, i) => (
          <div className="cmp-slot" key={i}>
            + Add
          </div>
        ))}
      </div>

      <button
        className="btn btn-primary btn-sm"
        disabled={compareProducts.length < 2}
        onClick={() => setCompareModalOpen(true)}
      >
        Compare ({compareProducts.length})
      </button>

      <button className="link" onClick={clearCompare} style={{ fontSize: "13px" }}>
        Clear
      </button>
    </div>
  );
}

