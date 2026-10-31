"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import type { HelpFaq } from "@/lib/help-data";

interface FaqListProps {
  items: HelpFaq[];
  /** Open the first item on load. */
  openFirst?: boolean;
}

export function FaqList({ items, openFirst = false }: FaqListProps) {
  const [open, setOpen] = useState<string | null>(openFirst ? items[0]?.id ?? null : null);

  return (
    <div>
      {items.map((f) => {
        const isOpen = open === f.id;
        return (
          <div key={f.id} className={`acc ${isOpen ? "open" : ""}`} id={f.id}>
            <button type="button" aria-expanded={isOpen} aria-controls={`${f.id}-ans`} onClick={() => setOpen(isOpen ? null : f.id)}>
              {f.q}
              <Icon name="plus" />
            </button>
            <div className="ans" id={`${f.id}-ans`} role="region">
              <p>{f.a}</p>
              {f.links && f.links.length > 0 && (
                <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "10px" }}>
                  {f.links.map(([label, href]) => (
                    <Link key={href} className="link" href={href}>
                      {label} <Icon name="arrow" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
