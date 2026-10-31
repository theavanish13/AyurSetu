"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";

const ORDERS_DATA = [
  {
    id: "ORD-2026-9041",
    customer: "Dr. Ramesh Vaidya (Vaidya Clinic)",
    type: "B2B_WHOLESALE",
    items: "Ashwagandha Extract 500mg (MOQ: 50 bottles)",
    amount: "₹13,400",
    batchNo: "AS-ASH-2026-B1",
    status: "DISPATCHED",
    date: "28 Oct 2026",
  },
  {
    id: "ORD-2026-9042",
    customer: "Pooja Sharma",
    type: "B2C_RETAIL",
    items: "Brahmi Tailam 100ml x 2",
    amount: "₹500",
    batchNo: "KL-BRH-2026-B4",
    status: "PROCESSING",
    date: "28 Oct 2026",
  },
  {
    id: "ORD-2026-9043",
    customer: "Shree Ayurvedic Stores (Distributor)",
    type: "B2B_WHOLESALE",
    items: "Triphala Tablets 60s (MOQ: 100 units)",
    amount: "₹16,800",
    batchNo: "PAT-TRI-2026-B9",
    status: "DELIVERED",
    date: "27 Oct 2026",
  },
];

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="h-6 w-6 text-emerald-700" />
            Marketplace Orders &amp; Wholesale RFQ Fulfillment
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            End-to-end B2B/B2C order lifecycle management with mandatory manufacturing batch numbers and GS1 barcode tracking.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <span className="font-semibold text-slate-800 text-sm">Order Operations</span>
          <span className="text-xs text-slate-500">3 recent orders</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Order ID</th>
                <th className="px-5 py-3">Buyer</th>
                <th className="px-5 py-3">Order Type</th>
                <th className="px-5 py-3">Items &amp; Batch No.</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Fulfillment Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ORDERS_DATA.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-emerald-950">
                    {item.id}
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-900">
                    {item.customer}
                  </td>
                  <td className="px-5 py-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                      {item.type}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-slate-800">{item.items}</div>
                    <div className="text-slate-400 font-mono text-[10px] mt-0.5">
                      Batch: {item.batchNo}
                    </div>
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-900">
                    {item.amount}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.status === "DELIVERED"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status === "DISPATCHED"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="text-emerald-700 hover:text-emerald-900 font-semibold text-xs">
                      View Dispatch →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
