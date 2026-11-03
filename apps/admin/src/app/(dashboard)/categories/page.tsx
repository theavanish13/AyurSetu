"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AlertCircle, ImagePlus, Layers, Plus, RefreshCw, Search, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import {
  createCategory,
  fetchAdminCategoryList,
  imageFileToDataUrl,
  updateCategory,
  type CategoryCounts,
  type CategoryInput,
  type CategoryRow,
} from "@/services/categories.service";

type Filter = "ALL" | "ACTIVE" | "INACTIVE";

const FILTERS: Array<{ key: Filter; label: string; count: keyof CategoryCounts }> = [
  { key: "ALL", label: "All", count: "all" },
  { key: "ACTIVE", label: "Active", count: "active" },
  { key: "INACTIVE", label: "Inactive", count: "inactive" },
];

const EMPTY_FORM = { title: "", slug: "", description: "", parentId: "", iconUrl: "", displayOrder: "" };

export default function CategoriesPage() {
  const [items, setItems] = useState<CategoryRow[]>([]);
  const [counts, setCounts] = useState<CategoryCounts>({ all: 0, active: 0, inactive: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [search, setSearch] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<CategoryRow | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [processingImage, setProcessingImage] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchAdminCategoryList();
      setItems(res.items);
      setCounts(res.counts);
    } catch (err) {
      setItems([]);
      setError(err instanceof Error ? err.message : "Could not load categories.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((c) => {
      if (filter === "ACTIVE" && !c.isActive) return false;
      if (filter === "INACTIVE" && c.isActive) return false;
      return !q || c.title.toLowerCase().includes(q) || c.slug.toLowerCase().includes(q);
    });
  }, [items, filter, search]);

  // Only top-level categories can be parents (one level deep).
  const parentOptions = items.filter((c) => !c.parentId && c.id !== editing?.id);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (c: CategoryRow) => {
    setEditing(c);
    setForm({
      title: c.title,
      slug: c.slug,
      description: c.description ?? "",
      parentId: c.parentId ?? "",
      iconUrl: c.iconUrl ?? "",
      displayOrder: String(c.displayOrder),
    });
    setShowForm(true);
  };

  const onPickImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setProcessingImage(true);
    try {
      const dataUrl = await imageFileToDataUrl(file);
      setForm((f) => ({ ...f, iconUrl: dataUrl }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not read that image");
    } finally {
      setProcessingImage(false);
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) {
        const payload: Partial<CategoryInput> = {
          title: form.title.trim(),
          description: form.description.trim(),
          displayOrder: form.displayOrder === "" ? undefined : Number(form.displayOrder),
        };
        if (form.slug.trim() && form.slug.trim() !== editing.slug) payload.slug = form.slug.trim();
        if (form.iconUrl.trim() !== (editing.iconUrl ?? "")) payload.iconUrl = form.iconUrl.trim() || null;
        if (form.parentId !== (editing.parentId ?? "")) payload.parentId = form.parentId || undefined;
        await updateCategory(editing.id, payload);
        toast.success(`“${form.title.trim()}” updated`);
      } else {
        const payload: CategoryInput = { title: form.title.trim() };
        if (form.slug.trim()) payload.slug = form.slug.trim();
        if (form.description.trim()) payload.description = form.description.trim();
        if (form.parentId) payload.parentId = form.parentId;
        if (form.iconUrl.trim()) payload.iconUrl = form.iconUrl.trim();
        if (form.displayOrder !== "") payload.displayOrder = Number(form.displayOrder);
        await createCategory(payload);
        toast.success(`“${payload.title}” created`);
      }
      closeForm();
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (c: CategoryRow) => {
    setBusyId(c.id);
    try {
      await updateCategory(c.id, { isActive: !c.isActive });
      toast.success(c.isActive ? `“${c.title}” hidden from the marketplace` : `“${c.title}” is live`);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  };

  const field = "w-full px-3 py-2 border border-slate-200 rounded-lg text-xs";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Layers className="h-6 w-6 text-emerald-700" />
            Categories
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Marketplace product categories. Inactive categories are hidden from the public shop.
          </p>
        </div>
        <div className="flex gap-2 self-start">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg flex items-center gap-1.5"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" /> Add category
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setFilter(f.key)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              filter === f.key ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {f.label} <span className="opacity-70">({counts[f.count]})</span>
          </button>
        ))}
        <div className="relative ml-auto w-full sm:w-72">
          <Search className="absolute left-3 top-2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or slug…"
            className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs"
          />
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4" /> {error}
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-xs min-w-[720px]">
          <thead className="bg-slate-50 text-slate-500 text-left">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Category</th>
              <th className="px-4 py-2.5 font-semibold">Parent</th>
              <th className="px-4 py-2.5 font-semibold">Order</th>
              <th className="px-4 py-2.5 font-semibold">Products</th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {!loading && visible.length === 0 && (
              <tr>
                <td colSpan={6} className="p-10 text-center text-slate-500">
                  <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  No categories match.
                </td>
              </tr>
            )}
            {visible.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/60">
                <td className="px-4 py-3 max-w-md">
                  <div className="font-semibold text-slate-900 truncate">{c.title}</div>
                  <div className="font-mono text-slate-400 truncate">/{c.slug}</div>
                </td>
                <td className="px-4 py-3 text-slate-600">{c.parentTitle ?? "—"}</td>
                <td className="px-4 py-3 text-slate-600">{c.displayOrder}</td>
                <td className="px-4 py-3 text-slate-600">{c.productCount.toLocaleString("en-IN")}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                      c.isActive ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {c.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      disabled={busyId === c.id}
                      onClick={() => toggleActive(c)}
                      className="px-2 py-1 border border-slate-200 rounded font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                    >
                      {c.isActive ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(c)}
                      className="px-2 py-1 border border-slate-200 rounded font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4" role="dialog" aria-modal="true">
          <form onSubmit={submit} className="w-full max-w-lg bg-white rounded-xl shadow-xl p-5 space-y-3 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">{editing ? "Edit category" : "Add category"}</h2>
              <button type="button" onClick={closeForm} aria-label="Close" className="p-1 text-slate-500 hover:text-slate-900">
                <X className="h-4 w-4" />
              </button>
            </div>

            <label className="block text-xs font-semibold text-slate-700">
              Name *
              <input
                required
                minLength={2}
                maxLength={100}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={`${field} mt-1 font-normal`}
              />
            </label>

            <label className="block text-xs font-semibold text-slate-700">
              Slug
              <input
                value={form.slug}
                pattern="[a-z0-9]+(-[a-z0-9]+)*"
                maxLength={50}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="auto-generated from the name"
                className={`${field} mt-1 font-mono font-normal`}
              />
            </label>

            <label className="block text-xs font-semibold text-slate-700">
              Description
              <textarea
                rows={3}
                maxLength={1000}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className={`${field} mt-1 font-normal`}
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs font-semibold text-slate-700">
                Parent category
                <select
                  value={form.parentId}
                  onChange={(e) => setForm({ ...form, parentId: e.target.value })}
                  className={`${field} mt-1 font-normal bg-white`}
                >
                  <option value="">None (top level)</option>
                  {parentOptions.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-xs font-semibold text-slate-700">
                Display order
                <input
                  type="number"
                  min={0}
                  max={32000}
                  value={form.displayOrder}
                  onChange={(e) => setForm({ ...form, displayOrder: e.target.value })}
                  placeholder="End of list"
                  className={`${field} mt-1 font-normal`}
                />
              </label>
            </div>

            <div className="text-xs font-semibold text-slate-700">
              Category image
              <div className="mt-1 flex items-center gap-3">
                <div className="h-20 w-20 shrink-0 rounded-lg border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center overflow-hidden">
                  {form.iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={form.iconUrl} alt="Category preview" className="h-full w-full object-cover" />
                  ) : (
                    <ImagePlus className="h-6 w-6 text-slate-400" />
                  )}
                </div>
                <div className="space-y-1.5">
                  <div className="flex gap-2">
                    <label className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer">
                      {processingImage ? "Processing…" : form.iconUrl ? "Replace image" : "Upload image"}
                      <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onPickImage} disabled={processingImage} className="sr-only" />
                    </label>
                    {form.iconUrl && (
                      <button
                        type="button"
                        onClick={() => setForm({ ...form, iconUrl: "" })}
                        className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-red-700 hover:bg-red-50 flex items-center gap-1"
                      >
                        <Trash2 className="h-3 w-3" /> Remove
                      </button>
                    )}
                  </div>
                  <p className="font-normal text-slate-500">PNG, JPEG or WebP. Resized automatically.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeForm}
                className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving || processingImage}
                className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold disabled:opacity-50"
              >
                {saving ? "Saving…" : editing ? "Save changes" : "Create category"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
