"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Handshake, Search, RefreshCw, AlertCircle, UserPlus, Mail, Phone, MapPin, Package } from "lucide-react";
import { toast } from "sonner";
import { WholesaleQuotes } from "@/components/wholesale-quotes";
import {
  BUYER_TYPE_LABELS,
  fetchWholesaleEnquiries,
  updateWholesaleEnquiry,
  type WholesaleBuyerType,
  type WholesaleCounts,
  type WholesaleEnquiry,
  type WholesaleStatus,
} from "@/services/wholesale.service";

const STATUS_STYLES: Record<WholesaleStatus, { label: string; className: string; hint: string }> = {
  NEW: { label: "New", className: "bg-blue-100 text-blue-800", hint: "Not yet reviewed" },
  FORWARDED: { label: "Forwarded", className: "bg-amber-100 text-amber-800", hint: "Sent to matching manufacturers" },
  QUOTED: { label: "Quoted", className: "bg-emerald-100 text-emerald-800", hint: "Supplier quote received" },
  CLOSED: { label: "Closed", className: "bg-slate-100 text-slate-600", hint: "Won, lost or withdrawn" },
};

const FILTERS: Array<{ key: WholesaleStatus | "ALL"; label: string; count: keyof WholesaleCounts }> = [
  { key: "ALL", label: "All", count: "all" },
  { key: "NEW", label: "New", count: "new" },
  { key: "FORWARDED", label: "Forwarded", count: "forwarded" },
  { key: "QUOTED", label: "Quoted", count: "quoted" },
  { key: "CLOSED", label: "Closed", count: "closed" },
];

const fmt = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "numeric", minute: "2-digit" });

export default function WholesaleEnquiriesPage() {
  const [items, setItems] = useState<WholesaleEnquiry[]>([]);
  const [counts, setCounts] = useState<WholesaleCounts>({ all: 0, new: 0, forwarded: 0, quoted: 0, closed: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<WholesaleStatus | "ALL">("NEW");
  const [businessType, setBusinessType] = useState<WholesaleBuyerType | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<WholesaleEnquiry | null>(null);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchWholesaleEnquiries({ status, businessType, q });
      setItems(res.items);
      setCounts(res.counts);
    } catch (err) {
      setItems([]);
      setError(err instanceof Error ? err.message : "Could not load enquiries.");
    } finally {
      setLoading(false);
    }
  }, [status, businessType, q]);

  useEffect(() => {
    load();
  }, [load]);

  const select = (e: WholesaleEnquiry) => {
    setSelected(e);
    setNotes(e.internalNotes || "");
  };

  const save = async (payload: { status?: WholesaleStatus; internalNotes?: string; assignToMe?: boolean }) => {
    if (!selected) return;
    setSaving(true);
    try {
      const updated = await updateWholesaleEnquiry(selected.id, payload);
      setSelected(updated);
      setItems((list) => list.map((i) => (i.id === updated.id ? updated : i)));
      toast.success(`${updated.referenceNumber} updated`);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const totalUnits = (e: WholesaleEnquiry) => e.items.reduce((n, i) => n + i.quantity, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Handshake className="h-6 w-6 text-emerald-700" />
            Wholesale Enquiries
          </h1>
          <p className="text-xs text-slate-500 mt-1">Quote requests from the Distributors page. Target: forward to matching manufacturers within one working day.</p>
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs self-start"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setStatus(f.key)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              status === f.key ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {f.label} <span className="opacity-70">({counts[f.count]})</span>
          </button>
        ))}
        <select
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value as WholesaleBuyerType | "ALL")}
          aria-label="Filter by business type"
          className="text-xs px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
        >
          <option value="ALL">All business types</option>
          {Object.entries(BUYER_TYPE_LABELS).map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
        <form
          className="relative ml-auto w-full sm:w-72"
          onSubmit={(e) => {
            e.preventDefault();
            setQ(search.trim());
          }}
        >
          <Search className="absolute left-3 top-2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search business, contact, reference…"
            className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs"
          />
        </form>
      </div>

      {error && (
        <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4" /> {error}
        </div>
      )}

      <div className="grid lg:grid-cols-[1fr_440px] gap-5 items-start">
        <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
          {!loading && items.length === 0 && (
            <div className="p-10 text-center text-slate-500 text-xs">
              <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
              No enquiries match these filters.
            </div>
          )}
          {items.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => select(e)}
              className={`w-full text-left p-4 hover:bg-slate-50 text-xs ${selected?.id === e.id ? "bg-emerald-50/60" : ""}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-slate-900">{e.businessName}</span>
                <span className="text-slate-400 shrink-0">{fmt(e.createdAt)}</span>
              </div>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${STATUS_STYLES[e.status].className}`}>{STATUS_STYLES[e.status].label}</span>
                <span className="text-slate-500">{BUYER_TYPE_LABELS[e.businessType]}</span>
                <span className="font-mono text-slate-400">{e.referenceNumber}</span>
              </div>
              <p className="text-slate-600 mt-1.5 line-clamp-1">
                {e.items.length} product{e.items.length === 1 ? "" : "s"} · {totalUnits(e).toLocaleString("en-IN")} units — {e.items.map((i) => i.productName).join(", ")}
              </p>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 text-xs lg:sticky lg:top-4">
          {!selected ? (
            <p className="text-slate-500 text-center py-10">Select an enquiry to review and update it.</p>
          ) : (
            <div className="space-y-4">
              <div>
                <div className="font-mono text-slate-400">{selected.referenceNumber}</div>
                <h2 className="text-base font-bold text-slate-900">{selected.businessName}</h2>
                <div className="text-slate-500">
                  {selected.contactPerson} · {BUYER_TYPE_LABELS[selected.businessType]}
                </div>
              </div>

              <div className="space-y-1.5">
                {selected.email && (
                  <a href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.referenceNumber}`)}`} className="flex items-center gap-2 text-emerald-800 font-semibold">
                    <Mail className="h-3.5 w-3.5" /> {selected.email}
                  </a>
                )}
                <a href={`tel:${selected.mobile.replace(/\s/g, "")}`} className="flex items-center gap-2 text-emerald-800 font-semibold">
                  <Phone className="h-3.5 w-3.5" /> {selected.mobile}
                </a>
                {selected.deliveryCity && (
                  <div className="flex items-center gap-2 text-slate-600">
                    <MapPin className="h-3.5 w-3.5" /> Deliver to {selected.deliveryCity}
                  </div>
                )}
              </div>

              <div>
                <div className="font-semibold text-slate-700 mb-1.5 flex items-center gap-1.5">
                  <Package className="h-3.5 w-3.5" /> Requested products
                </div>
                <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
                  {selected.items.map((i) => (
                    <div key={i.id} className="flex items-center justify-between gap-3 px-3 py-2">
                      <span className="text-slate-800">
                        {i.productName}
                        {!i.productId && <span className="ml-1.5 text-[10px] text-slate-400">(not in catalogue)</span>}
                      </span>
                      <b className="text-slate-900 shrink-0">{i.quantity.toLocaleString("en-IN")}</b>
                    </div>
                  ))}
                </div>
              </div>

              <WholesaleQuotes
                enquiry={selected}
                onChange={(updated) => {
                  setSelected(updated);
                  setItems((list) => list.map((i) => (i.id === updated.id ? updated : i)));
                  load();
                }}
              />

              {selected.message && <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 whitespace-pre-wrap text-slate-800">{selected.message}</div>}

              <div className="flex items-center justify-between">
                <span className="text-slate-500">Owner: {selected.assignedTo ? `${selected.assignedTo.firstName} ${selected.assignedTo.lastName}` : "Unassigned"}</span>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => save({ assignToMe: true })}
                  className="px-2 py-1 border border-slate-200 rounded font-semibold inline-flex items-center gap-1"
                >
                  <UserPlus className="h-3 w-3" /> Assign to me
                </button>
              </div>

              <div>
                <div className="font-semibold text-slate-700 mb-1">Status</div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(STATUS_STYLES) as WholesaleStatus[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      title={STATUS_STYLES[s].hint}
                      disabled={saving || selected.status === s}
                      onClick={() => save({ status: s })}
                      className={`px-2.5 py-1 rounded-full font-semibold border ${
                        selected.status === s ? `${STATUS_STYLES[s].className} border-transparent` : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {STATUS_STYLES[s].label}
                    </button>
                  ))}
                </div>
                {selected.forwardedAt && <div className="text-slate-400 mt-1.5">Forwarded {fmt(selected.forwardedAt)}</div>}
              </div>

              <div>
                <label htmlFor="ws-notes" className="block font-semibold text-slate-700 mb-1">
                  Internal notes
                </label>
                <textarea
                  id="ws-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg"
                  placeholder="Which manufacturers were contacted, quote status, follow-up date…"
                />
                <button
                  type="button"
                  disabled={saving || notes === (selected.internalNotes || "")}
                  onClick={() => save({ internalNotes: notes })}
                  className="mt-2 px-3 py-1.5 bg-emerald-800 text-white rounded-lg font-semibold disabled:opacity-50"
                >
                  Save notes
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
