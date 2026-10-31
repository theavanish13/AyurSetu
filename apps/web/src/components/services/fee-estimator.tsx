"use client";

import React, { useState } from "react";
import { REGULATORY_SERVICES } from "@/lib/services-data";
import { Icon } from "@/components/shared/icons-sprite";

interface FeeEstimatorProps {
  onRequestQuote: (quoteSummary: string, estimatedTotal: number) => void;
}

export function FeeEstimator({ onRequestQuote }: FeeEstimatorProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(["AYU-SRV-MFG", "AYU-SRV-LABEL"]),
  );
  const [isPriority, setIsPriority] = useState(false);

  const toggleService = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedIds(next);
  };

  // Calculations
  const selectedServices = REGULATORY_SERVICES.filter((s) => selectedIds.has(s.id));
  const subtotal = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const priorityFee = isPriority ? Math.round(subtotal * 0.25) : 0;
  const taxableAmount = subtotal + priorityFee;
  const gst = Math.round(taxableAmount * 0.18);
  const total = taxableAmount + gst;

  const handleRequestQuotation = () => {
    const titles = selectedServices.map((s) => s.title).join(", ");
    const summary = `${titles || "Consultancy Services"}${isPriority ? " (Priority Fast-Track)" : ""}`;
    onRequestQuote(summary, total);
  };

  return (
    <div className="card" id="services-estimate" style={{ padding: "32px", gap: "28px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <span className="eyebrow">Interactive Fee Estimator</span>
          <h2 style={{ fontSize: "28px", marginTop: "4px" }}>Calculate your consultancy fees</h2>
          <p className="muted" style={{ marginTop: "6px" }}>
            Select the services you need to see a transparent starting quote with statutory GST breakdown.
          </p>
        </div>

        {/* Priority Speed Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "var(--cream)", padding: "6px 12px", borderRadius: "24px", border: "1px solid var(--line)" }}>
          <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--ink)" }}>Fast-track priority (+25%)</span>
          <button
            type="button"
            className={`chip-btn ${isPriority ? "on" : ""}`}
            style={{ padding: "4px 12px", fontSize: "12px", minHeight: "28px" }}
            onClick={() => setIsPriority(!isPriority)}
          >
            {isPriority ? "Active" : "Normal"}
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px", alignItems: "start" }}>
        {/* Service Checkboxes */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ fontSize: "13px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)" }}>
            Select Services Required
          </span>

          {REGULATORY_SERVICES.map((s) => {
            const isChecked = selectedIds.has(s.id);
            return (
              <label
                key={s.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 16px",
                  borderRadius: "12px",
                  border: isChecked ? "2px solid var(--forest)" : "1px solid var(--line)",
                  background: isChecked ? "var(--cream)" : "#fff",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleService(s.id)}
                    style={{ width: "18px", height: "18px", accentColor: "var(--forest)" }}
                  />
                  <div>
                    <div style={{ fontWeight: "700", fontSize: "14px", color: "var(--ink)" }}>{s.title}</div>
                    <div className="muted" style={{ fontSize: "12px" }}>
                      Turnaround: {s.time}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: "700", fontSize: "15px", color: "var(--forest)" }}>
                    ₹{s.price.toLocaleString("en-IN")}
                  </div>
                  <div className="muted" style={{ fontSize: "11px" }}>
                    + 18% GST
                  </div>
                </div>
              </label>
            );
          })}
        </div>

        {/* Live Quotation Summary Card */}
        <div
          className="card"
          style={{
            background: "var(--mist)",
            border: "1px solid var(--line)",
            padding: "24px",
            gap: "16px",
            position: "sticky",
            top: "120px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span className="eyebrow" style={{ color: "var(--forest)" }}>
              Estimated Investment
            </span>
            <span className="chip">{selectedServices.length} selected</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "8px" }}>
            {selectedServices.length > 0 ? (
              selectedServices.map((s) => (
                <div
                  key={s.id}
                  style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--ink)" }}
                >
                  <span>{s.title}</span>
                  <span style={{ fontWeight: "600" }}>₹{s.price.toLocaleString("en-IN")}</span>
                </div>
              ))
            ) : (
              <p className="muted" style={{ fontSize: "13px" }}>
                Select at least one service from the list.
              </p>
            )}

            {isPriority && selectedServices.length > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--amber)" }}>
                <span>Priority fast-track processing (+25%)</span>
                <span style={{ fontWeight: "600" }}>₹{priorityFee.toLocaleString("en-IN")}</span>
              </div>
            )}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "13px",
                color: "var(--muted)",
                paddingTop: "10px",
                borderTop: "1px dashed var(--line)",
              }}
            >
              <span>Statutory Goods &amp; Services Tax (18% GST)</span>
              <span>₹{gst.toLocaleString("en-IN")}</span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                fontSize: "18px",
                fontWeight: "700",
                color: "var(--forest)",
                paddingTop: "12px",
                borderTop: "2px solid var(--line)",
              }}
            >
              <span>Estimated Total:</span>
              <span style={{ fontSize: "24px" }}>₹{total.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <p className="muted" style={{ fontSize: "12px", lineHeight: "1.5" }}>
            Indicative only. Official State Licensing Authority treasury fees, NABL laboratory charges, and courier
            disbursements are billed separately at actuals.
          </p>

          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={selectedServices.length === 0}
            onClick={handleRequestQuotation}
          >
            Request This Formal Quotation <Icon name="arrow" />
          </button>
        </div>
      </div>
    </div>
  );
}

