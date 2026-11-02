"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import {
  addWholesaleQuote,
  withdrawWholesaleQuote,
  type WholesaleEnquiry,
  type WholesaleQuoteStatus,
} from "@/services/wholesale.service";

const QUOTE_STYLES: Record<WholesaleQuoteStatus, string> = {
  SUBMITTED: "bg-amber-100 text-amber-800",
  ACCEPTED: "bg-emerald-100 text-emerald-800",
  DECLINED: "bg-slate-100 text-slate-600",
};

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const today = () => new Date().toISOString().slice(0, 10);
const inDays = (d: number) => new Date(Date.now() + d * 86_400_000).toISOString().slice(0, 10);

/** Staff enter each supplier's reply here; buyers then compare them on the public "Track enquiry" page. */
export function WholesaleQuotes({ enquiry, onChange }: { enquiry: WholesaleEnquiry; onChange: (e: WholesaleEnquiry) => void }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [supplier, setSupplier] = useState("");
  const [lead, setLead] = useState("14");
  const [validUntil, setValidUntil] = useState(inDays(30));
  const [terms, setTerms] = useState("");
  const [notes, setNotes] = useState("");
  const [prices, setPrices] = useState<Record<string, string>>({});

  const qty = new Map(enquiry.items.map((i) => [i.id, i.quantity]));
  const closed = enquiry.status === "CLOSED";

  const reset = () => {
    setSupplier("");
    setLead("14");
    setValidUntil(inDays(30));
    setTerms("");
    setNotes("");
    setPrices({});
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const lines = enquiry.items
      .filter((i) => prices[i.id]?.trim())
      .map((i) => ({ itemId: i.id, unitPrice: Number(prices[i.id]) }));
    if (supplier.trim().length < 2) return toast.error("Enter the supplier name.");
    if (lines.length === 0) return toast.error("Price at least one product.");
    if (lines.some((l) => !(l.unitPrice > 0))) return toast.error("Unit prices must be greater than zero.");
    const leadDays = Number(lead);
    if (!Number.isInteger(leadDays) || leadDays < 0) return toast.error("Lead time must be a whole number of days.");

    setBusy(true);
    try {
      const updated = await addWholesaleQuote(enquiry.id, {
        supplierName: supplier.trim(),
        leadTimeDays: leadDays,
        validUntil,
        paymentTerms: terms.trim() || undefined,
        notes: notes.trim() || undefined,
        lines,
      });
      onChange(updated);
      toast.success(`Quote from ${supplier.trim()} recorded${enquiry.email ? " and the buyer was notified" : ""}`);
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save the quote");
    } finally {
      setBusy(false);
    }
  };

  const withdraw = async (id: string, name: string) => {
    if (!window.confirm(`Withdraw the quote from ${name}? The buyer will no longer see it.`)) return;
    try {
      onChange(await withdrawWholesaleQuote(id));
      toast.success("Quote withdrawn");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not withdraw the quote");
    }
  };

  const total = (lines: WholesaleEnquiry["quotes"][number]["lines"]) =>
    lines.reduce((sum, l) => sum + Number(l.unitPrice) * (qty.get(l.itemId) ?? 0), 0);

  const inputCls = "w-full px-2.5 py-1.5 border border-slate-300 rounded-lg text-xs";

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <div className="font-semibold text-slate-700">Supplier quotes ({enquiry.quotes.length})</div>
        {!closed && !open && (
          <button type="button" onClick={() => setOpen(true)} className="px-2 py-1 border border-slate-200 rounded font-semibold inline-flex items-center gap-1 hover:bg-slate-50">
            <Plus className="h-3 w-3" /> Add quote
          </button>
        )}
      </div>

      {enquiry.quotes.length === 0 && !open && <p className="text-slate-400">No quotes recorded yet.</p>}

      <div className="space-y-2">
        {enquiry.quotes.map((q) => (
          <div key={q.id} className="border border-slate-200 rounded-lg p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold text-slate-900">{q.supplierName}</div>
                <div className="font-mono text-slate-400">{q.quoteNumber}</div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${QUOTE_STYLES[q.status]}`}>{q.status.charAt(0) + q.status.slice(1).toLowerCase()}</span>
                {q.status === "SUBMITTED" && (
                  <button type="button" aria-label={`Withdraw quote from ${q.supplierName}`} onClick={() => withdraw(q.id, q.supplierName)} className="p-1 text-slate-400 hover:text-red-700">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
            <div className="mt-1.5 text-slate-600">
              <b className="text-slate-900">{inr(total(q.lines))}</b> total · {q.leadTimeDays} days lead · valid till {new Date(q.validUntil).toLocaleDateString("en-IN")}
            </div>
            {q.paymentTerms && <div className="text-slate-500">Terms: {q.paymentTerms}</div>}
            {q.notes && <div className="text-slate-500 whitespace-pre-wrap">{q.notes}</div>}
          </div>
        ))}
      </div>

      {open && (
        <form onSubmit={submit} className="mt-2 border border-emerald-200 bg-emerald-50/40 rounded-lg p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <b className="text-slate-800">New supplier quote</b>
            <button type="button" aria-label="Cancel" onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-700">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div>
            <label htmlFor="wq-supplier" className="block font-semibold text-slate-700 mb-1">Supplier</label>
            <input id="wq-supplier" className={inputCls} value={supplier} onChange={(e) => setSupplier(e.target.value)} placeholder="e.g. Kerala Ayurveda Works" />
          </div>
          <div className="space-y-1.5">
            <div className="font-semibold text-slate-700">Unit price (₹) per product</div>
            {enquiry.items.map((i) => (
              <div key={i.id} className="flex items-center gap-2">
                <label htmlFor={`wq-${i.id}`} className="flex-1 text-slate-700 min-w-0 truncate">
                  {i.productName} <span className="text-slate-400">× {i.quantity.toLocaleString("en-IN")}</span>
                </label>
                <input
                  id={`wq-${i.id}`}
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  className={`${inputCls} w-28`}
                  value={prices[i.id] ?? ""}
                  onChange={(e) => setPrices((p) => ({ ...p, [i.id]: e.target.value }))}
                  placeholder="—"
                />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="wq-lead" className="block font-semibold text-slate-700 mb-1">Lead time (days)</label>
              <input id="wq-lead" type="number" min="0" className={inputCls} value={lead} onChange={(e) => setLead(e.target.value)} />
            </div>
            <div>
              <label htmlFor="wq-valid" className="block font-semibold text-slate-700 mb-1">Valid until</label>
              <input id="wq-valid" type="date" min={today()} className={inputCls} value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
            </div>
          </div>
          <div>
            <label htmlFor="wq-terms" className="block font-semibold text-slate-700 mb-1">Payment terms</label>
            <input id="wq-terms" className={inputCls} value={terms} onChange={(e) => setTerms(e.target.value)} placeholder="e.g. 50% advance, balance on dispatch" />
          </div>
          <div>
            <label htmlFor="wq-notes" className="block font-semibold text-slate-700 mb-1">Notes for the buyer</label>
            <textarea id="wq-notes" rows={2} className={inputCls} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
          <button type="submit" disabled={busy} className="px-3 py-1.5 bg-emerald-800 text-white rounded-lg font-semibold disabled:opacity-50">
            {busy ? "Saving…" : "Save quote"}
          </button>
        </form>
      )}
    </div>
  );
}
