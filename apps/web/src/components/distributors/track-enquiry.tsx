"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { FormNotice } from "@/components/auth/auth-shell";
import { describeApiError } from "@/lib/api/errors";
import {
  respondToWholesaleQuote,
  trackWholesaleEnquiry,
  type TrackedEnquiry,
  type TrackedQuote,
  type WholesaleEnquiryStatus,
} from "@/lib/api/distributors";

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

const STATUS_COPY: Record<WholesaleEnquiryStatus, [label: string, hint: string]> = {
  NEW: ["Received", "We are reviewing your enquiry."],
  FORWARDED: ["With suppliers", "Sent to matching verified manufacturers. Replies usually arrive within 2 working days."],
  QUOTED: ["Quotes ready", "Compare the quotes below and accept the one that suits you."],
  CLOSED: ["Closed", "This enquiry is complete."],
};

export function TrackEnquiry({ initialRef = "" }: { initialRef?: string }) {
  const [reference, setReference] = useState(initialRef);
  const [mobile, setMobile] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<TrackedEnquiry | null>(null);
  const [actingOn, setActingOn] = useState<string | null>(null);

  const lookup = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    setError(null);
    try {
      setData(await trackWholesaleEnquiry(reference.trim().toUpperCase(), mobile.trim()));
    } catch (err) {
      setData(null);
      setError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const respond = async (q: TrackedQuote, action: "ACCEPT" | "DECLINE") => {
    if (!data) return;
    const verb = action === "ACCEPT" ? `Accept the quote from ${q.supplierName}? Other open quotes will be declined.` : `Decline the quote from ${q.supplierName}?`;
    if (!window.confirm(verb)) return;
    setActingOn(q.id);
    setError(null);
    try {
      setData(await respondToWholesaleQuote(q.id, data.referenceNumber, mobile.trim(), action));
    } catch (err) {
      setError(describeApiError(err).message);
    } finally {
      setActingOn(null);
    }
  };

  return (
    <div style={{ display: "grid", gap: 28 }}>
      <form className="card form" onSubmit={lookup} style={{ padding: 28 }} noValidate>
        <div className="field">
          <label htmlFor="t-ref">Enquiry reference <i>*</i></label>
          <input id="t-ref" className="input" placeholder="AS-WQ-2026-1234" value={reference} onChange={(e) => setReference(e.target.value)} autoCapitalize="characters" />
        </div>
        <div className="field">
          <label htmlFor="t-mobile">Mobile used on the enquiry <i>*</i></label>
          <input id="t-mobile" className="input" type="tel" placeholder="+91 98765 43210" value={mobile} onChange={(e) => setMobile(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary field full" disabled={busy || !reference.trim() || !mobile.trim()}>
          {busy ? "Looking up…" : <>Track enquiry <Icon name="arrow" /></>}
        </button>
      </form>

      {error && <FormNotice>{error}</FormNotice>}

      {data && (
        <div style={{ display: "grid", gap: 24 }}>
          <div className="card" style={{ gap: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
              <div>
                <span className="ref">{data.referenceNumber}</span>
                <h2 style={{ marginTop: 6 }}>{data.businessName}</h2>
              </div>
              <span className="chip gold">{STATUS_COPY[data.status][0]}</span>
            </div>
            <p className="muted">{STATUS_COPY[data.status][1]}</p>
            <p className="muted" style={{ fontSize: 13 }}>
              Submitted {fmtDate(data.createdAt)} · {data.items.length} product{data.items.length === 1 ? "" : "s"}
            </p>
          </div>

          {data.quotes.length === 0 ? (
            <div className="card" style={{ alignItems: "center", textAlign: "center", padding: 36 }}>
              <h3>No quotes yet</h3>
              <p className="muted">We will email you when the first supplier replies. You can come back to this page any time.</p>
            </div>
          ) : (
            <QuoteComparison data={data} actingOn={actingOn} onRespond={respond} />
          )}
        </div>
      )}
    </div>
  );
}

function QuoteComparison({
  data,
  actingOn,
  onRespond,
}: {
  data: TrackedEnquiry;
  actingOn: string | null;
  onRespond: (q: TrackedQuote, action: "ACCEPT" | "DECLINE") => void;
}) {
  const open = data.quotes.filter((q) => q.status === "SUBMITTED" && !q.expired);
  const bestTotal = open.length > 1 ? Math.min(...open.map((q) => q.total)) : null;
  const priceFor = (q: TrackedQuote, itemId: string) => q.lines.find((l) => l.itemId === itemId)?.unitPrice;

  return (
    <div className="tbl-wrap">
      <table className="tbl" style={{ minWidth: 520 + data.quotes.length * 190 }}>
        <thead>
          <tr>
            <th>Product (qty)</th>
            {data.quotes.map((q) => (
              <th key={q.id}>
                {q.supplierName}
                <div style={{ textTransform: "none", letterSpacing: 0, fontWeight: 500 }} className="muted">{q.quoteNumber}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.items.map((i) => (
            <tr key={i.id}>
              <td>
                <b>{i.productName}</b>
                <div className="muted" style={{ fontSize: 12.5 }}>{i.quantity.toLocaleString("en-IN")} units</div>
              </td>
              {data.quotes.map((q) => {
                const p = priceFor(q, i.id);
                return <td key={q.id}>{p === undefined ? <span className="muted">Not quoted</span> : `${inr(p)} / unit`}</td>;
              })}
            </tr>
          ))}
          <tr>
            <td><b>Quote total</b></td>
            {data.quotes.map((q) => (
              <td key={q.id}>
                <b>{inr(q.total)}</b>
                {bestTotal !== null && q.total === bestTotal && q.status === "SUBMITTED" && <span className="chip gold" style={{ marginLeft: 6 }}>Lowest</span>}
              </td>
            ))}
          </tr>
          <tr>
            <td>Lead time</td>
            {data.quotes.map((q) => <td key={q.id}>{q.leadTimeDays} days</td>)}
          </tr>
          <tr>
            <td>Valid until</td>
            {data.quotes.map((q) => (
              <td key={q.id}>
                {fmtDate(q.validUntil)}
                {q.expired && <span className="chip red" style={{ marginLeft: 6 }}>Expired</span>}
              </td>
            ))}
          </tr>
          <tr>
            <td>Payment terms</td>
            {data.quotes.map((q) => <td key={q.id}>{q.paymentTerms || "—"}</td>)}
          </tr>
          <tr>
            <td>Notes</td>
            {data.quotes.map((q) => <td key={q.id} style={{ whiteSpace: "normal", minWidth: 180 }}>{q.notes || "—"}</td>)}
          </tr>
          <tr>
            <td />
            {data.quotes.map((q) => (
              <td key={q.id}>
                {q.status === "ACCEPTED" ? (
                  <span className="chip">Accepted</span>
                ) : q.status === "DECLINED" ? (
                  <span className="chip red">Declined</span>
                ) : q.expired ? (
                  <span className="muted">Ask us for a fresh quote</span>
                ) : (
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <button type="button" className="btn btn-primary btn-sm" disabled={actingOn === q.id} onClick={() => onRespond(q, "ACCEPT")}>
                      Accept
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" disabled={actingOn === q.id} onClick={() => onRespond(q, "DECLINE")}>
                      Decline
                    </button>
                  </div>
                )}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      {data.status === "CLOSED" && (
        <p className="muted" style={{ padding: 16, fontSize: 13.5 }}>
          Thanks for choosing a supplier. Our team will be in touch to confirm the order.{" "}
          <Link href="/contact" className="link">Contact us</Link> if anything needs changing.
        </p>
      )}
    </div>
  );
}
