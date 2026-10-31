"use client";

import React, { useState } from "react";
import { Icon } from "@/components/shared/icons-sprite";

export function FaqAccordion({ items }: { items: Array<[question: string, answer: string]> }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div>
      {items.map(([q, a], i) => (
        <div key={q} className={`acc ${open === i ? "open" : ""}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {q}
            <Icon name="plus" />
          </button>
          <div className="ans">{a}</div>
        </div>
      ))}
    </div>
  );
}
