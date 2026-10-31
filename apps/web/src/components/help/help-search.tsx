"use client";

import React, { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { FaqList } from "./faq-list";
import { getCategory, searchHelp } from "@/lib/help-data";

export function HelpSearch() {
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const trimmed = deferred.trim();
  const hits = useMemo(() => (trimmed.length >= 2 ? searchHelp(trimmed) : []), [trimmed]);

  return (
    <div>
      <form
        role="search"
        onSubmit={(e) => e.preventDefault()}
        style={{ position: "relative", maxWidth: "640px" }}
      >
        <label htmlFor="help-q" className="sr-only" style={{ position: "absolute", left: "-9999px" }}>
          Search the Help Centre
        </label>
        <input
          id="help-q"
          className="input"
          type="search"
          autoComplete="off"
          placeholder="Search for licence fees, returns, passwords…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ height: "54px", paddingLeft: "48px", fontSize: "16px", borderRadius: "27px" }}
        />
        <span style={{ position: "absolute", left: "16px", top: "15px", color: "var(--leaf)" }}>
          <Icon name="search" />
        </span>
      </form>

      {trimmed.length >= 2 && (
        <div style={{ marginTop: "24px", maxWidth: "820px" }} aria-live="polite">
          {hits.length > 0 ? (
            <>
              <p className="muted" style={{ marginBottom: "12px", fontSize: "14px" }}>
                {hits.length} result{hits.length === 1 ? "" : "s"} for “{trimmed}”
              </p>
              <FaqList items={hits.map((h) => h.faq)} openFirst />
              <p className="muted" style={{ marginTop: "12px", fontSize: "13px" }}>
                From: {Array.from(new Set(hits.map((h) => getCategory(h.faq.category)?.title))).filter(Boolean).join(", ")}
              </p>
            </>
          ) : (
            <div className="empty">
              <Icon name="search" />
              <h3>No answers for “{trimmed}”</h3>
              <p className="muted">Try a different word, browse a topic below, or ask our team directly.</p>
              <Link className="btn btn-primary btn-sm" href={`/contact`}>
                Contact Us <Icon name="arrow" />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
