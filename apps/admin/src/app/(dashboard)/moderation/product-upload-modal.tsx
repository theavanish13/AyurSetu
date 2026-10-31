"use client";

import React, { useState, useEffect } from "react";
import {
  X,
  UploadCloud,
  FileCheck2,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Layers,
  IndianRupee,
  Package,
  Building,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import {
  createProduct,
  fetchAdminCategories,
  CategoryOption,
  CATEGORIES_LIST,
  CreateProductPayload,
} from "@/services/catalog-moderation.service";

interface ProductUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  initialCategoryId?: string;
}

const DOSAGE_FORMS = [
  "TABLET",
  "CAPSULE",
  "OIL",
  "CHURNA",
  "AVALEHA",
  "KWATHA",
  "ASAVA_ARISHTA",
  "BHASMA",
  "CREAM",
  "GEL",
  "SYRUP",
  "DROPS",
];

const PREDEFINED_BRANDS = [
  "Kerala Ayurveda",
  "Himalaya Wellness",
  "Dabur",
  "Biotique",
  "Patanjali",
  "Zandu",
  "Vanaushadhi Labs",
  "Nirmal Ayur",
  "Sahyadri Herbals",
  "Ganga Botanicals",
];

export function ProductUploadModal({
  isOpen,
  onClose,
  onSuccess,
  initialCategoryId,
}: ProductUploadModalProps) {
  const [categories, setCategories] = useState<CategoryOption[]>(CATEGORIES_LIST);
  const [loading, setLoading] = useState(false);

  // Form State
  const [categoryId, setCategoryId] = useState(initialCategoryId || "ayurvedic-medicines");
  const [title, setTitle] = useState("");
  const [ayurvedicName, setAyurvedicName] = useState("");
  const [brandName, setBrandName] = useState(PREDEFINED_BRANDS[0]);
  const [customBrand, setCustomBrand] = useState("");
  const [dosageForm, setDosageForm] = useState("TABLET");
  const [formulationType, setFormulationType] = useState<"CLASSICAL" | "PATENT_PROPRIETARY">("CLASSICAL");
  const [packagingSize, setPackagingSize] = useState("60 Tablets / 500mg");
  const [retailMrp, setRetailMrp] = useState<number | "">(450);
  const [sellingPrice, setSellingPrice] = useState<number | "">(399);
  const [baseMoq, setBaseMoq] = useState<number>(1);
  const [stockQuantity, setStockQuantity] = useState<number>(100);
  const [shortDescription, setShortDescription] = useState("");
  const [classicalReference, setClassicalReference] = useState("");
  const [ayushLicenseNo, setAyushLicenseNo] = useState("AYU-KL-MFG-2021-049");
  const [status, setStatus] = useState<"PUBLISHED" | "UNDER_REVIEW">("PUBLISHED");

  // Schedule E(1) Compliance
  const [containsScheduleE1, setContainsScheduleE1] = useState(false);
  const [scheduleE1Notes, setScheduleE1Notes] = useState("");

  // NABL COA Quality Attributes
  const [batchNumber, setBatchNumber] = useState(`BAT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
  const [nablLabName, setNablLabName] = useState("Shriram Institute for Industrial Research (NABL TC-5421)");
  const [nablReportNo, setNablReportNo] = useState(`NABL-AYU-${Math.floor(10000 + Math.random() * 90000)}`);
  const [heavyMetalsPass, setHeavyMetalsPass] = useState(true);
  const [microbiologicalPass, setMicrobiologicalPass] = useState(true);
  const [pesticideResiduesPass, setPesticideResiduesPass] = useState(true);

  // Tab state within modal
  const [activeTab, setActiveTab] = useState<"basics" | "commercials" | "compliance" | "nabl">("basics");

  useEffect(() => {
    if (isOpen) {
      fetchAdminCategories().then((cats) => {
        if (cats && cats.length > 0) {
          setCategories(cats);
        }
      });
      if (initialCategoryId) {
        setCategoryId(initialCategoryId);
      }
    }
  }, [isOpen, initialCategoryId]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Please enter a product commercial title.");
      setActiveTab("basics");
      return;
    }

    if (!ayurvedicName.trim()) {
      toast.error("Please enter an Ayurvedic / botanical formulation name.");
      setActiveTab("basics");
      return;
    }

    if (!retailMrp || Number(retailMrp) <= 0) {
      toast.error("Please specify a valid Retail MRP.");
      setActiveTab("commercials");
      return;
    }

    if (!sellingPrice || Number(sellingPrice) <= 0) {
      toast.error("Please specify a valid Marketplace Selling Price.");
      setActiveTab("commercials");
      return;
    }

    if (Number(sellingPrice) > Number(retailMrp)) {
      toast.error("Selling price cannot exceed statutory retail MRP.");
      setActiveTab("commercials");
      return;
    }

    if (containsScheduleE1 && !scheduleE1Notes.trim()) {
      toast.error("Schedule E(1) requires specifying the poisonous botanical herb name.");
      setActiveTab("compliance");
      return;
    }

    const effectiveBrand = brandName === "OTHER" ? (customBrand.trim() || "AyurSetu Herbals") : brandName;

    const payload: CreateProductPayload = {
      categoryId,
      title: title.trim(),
      ayurvedicName: ayurvedicName.trim(),
      brandName: effectiveBrand,
      dosageForm,
      formulationType,
      packagingSize: packagingSize.trim() || "Standard Pack",
      retailMrp: Number(retailMrp),
      sellingPrice: Number(sellingPrice),
      baseMoq: Number(baseMoq) || 1,
      stockQuantity: Number(stockQuantity) || 100,
      shortDescription: shortDescription.trim() || undefined,
      classicalReference: classicalReference.trim() || undefined,
      ayushLicenseNo: ayushLicenseNo.trim() || "AYU-KL-MFG-2021-049",
      containsScheduleE1,
      scheduleE1Notes: containsScheduleE1 ? scheduleE1Notes.trim() : undefined,
      status,
      verificationLevel: 3,
      batchNumber: batchNumber.trim(),
      nablLabName: nablLabName.trim(),
      nablReportNo: nablReportNo.trim(),
      heavyMetalsPass,
      microbiologicalPass,
      pesticideResiduesPass,
    };

    setLoading(true);
    try {
      const res = await createProduct(payload);
      if (res.success) {
        toast.success(`Formulation "${payload.title}" created successfully!`);
        onSuccess();
      } else {
        toast.error(res.message || "Failed to create product.");
      }
    } catch {
      toast.error("An unexpected error occurred while uploading formulation.");
    } finally {
      setLoading(false);
    }
  };

  const selectedCat = categories.find((c) => c.id === categoryId || c.slug === categoryId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/80">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg">
              <UploadCloud className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Upload Product Formulation Under Specified Category
              </h2>
              <p className="text-xs text-slate-500">
                Register verified classical &amp; proprietary Ayurvedic formulations with statutory AYUSH compliance.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 rounded-lg p-1 hover:bg-slate-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-white px-6 pt-2">
          <button
            type="button"
            onClick={() => setActiveTab("basics")}
            className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === "basics"
                ? "border-emerald-700 text-emerald-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            1. Category &amp; Identity
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("commercials")}
            className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === "commercials"
                ? "border-emerald-700 text-emerald-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <IndianRupee className="h-3.5 w-3.5" />
            2. Commercials &amp; Stock
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("compliance")}
            className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === "compliance"
                ? "border-emerald-700 text-emerald-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <FileCheck2 className="h-3.5 w-3.5" />
            3. Statutory AYUSH &amp; Rule 161
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("nabl")}
            className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === "nabl"
                ? "border-emerald-700 text-emerald-800"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            4. NABL Quality COA
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* TAB 1: Basics & Category */}
          {activeTab === "basics" && (
            <div className="space-y-4 animate-in fade-in duration-100">
              {/* Category Picker */}
              <div className="p-3.5 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-1.5">
                <label className="block text-xs font-bold text-emerald-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-emerald-700" />
                  Specified Target Commercial Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-emerald-300 rounded-lg font-medium text-slate-800 focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.title} ({cat.slug || cat.id})
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-emerald-800">
                  Target storefront path: <code className="font-mono font-bold">/shop/{selectedCat?.slug || categoryId}</code>
                </p>
              </div>

              {/* Title & Ayurvedic Name */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Commercial Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Brahmi Vati Gold Standard 500mg"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Classical Ayurvedic Formulation Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ayurvedicName}
                    onChange={(e) => setAyurvedicName(e.target.value)}
                    placeholder="e.g. Brahmi Vati Suvarna Yukta"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Brand & Dosage Form */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <Building className="h-3.5 w-3.5 text-slate-400" />
                    Brand / Manufacturer *
                  </label>
                  <select
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  >
                    {PREDEFINED_BRANDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                    <option value="OTHER">Custom Brand...</option>
                  </select>
                </div>

                {brandName === "OTHER" && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Enter Custom Brand Name *
                    </label>
                    <input
                      type="text"
                      value={customBrand}
                      onChange={(e) => setCustomBrand(e.target.value)}
                      placeholder="e.g. Kottakkal Arya Vaidya Sala"
                      className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Dosage Form *
                  </label>
                  <select
                    value={dosageForm}
                    onChange={(e) => setDosageForm(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  >
                    {DOSAGE_FORMS.map((df) => (
                      <option key={df} value={df}>
                        {df}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Formulation Type
                  </label>
                  <select
                    value={formulationType}
                    onChange={(e) => setFormulationType(e.target.value as any)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  >
                    <option value="CLASSICAL">Classical Ayurvedic Medicine</option>
                    <option value="PATENT_PROPRIETARY">Ayurvedic Proprietary Medicine</option>
                  </select>
                </div>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Therapeutic Monograph / Clinical Summary
                </label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  placeholder="e.g. Standardized Rasayana indicated for cognitive enhancement, neuro-nourishment, and stress relief."
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                />
              </div>
            </div>
          )}

          {/* TAB 2: Commercials & Stock */}
          {activeTab === "commercials" && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <Package className="h-3.5 w-3.5 text-slate-400" />
                    Packaging Unit &amp; Size *
                  </label>
                  <input
                    type="text"
                    required
                    value={packagingSize}
                    onChange={(e) => setPackagingSize(e.target.value)}
                    placeholder="e.g. 60 Tablets / 500mg, 200 ml, 100g Jar"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Initial Stock Inventory (Units) *
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(Number(e.target.value))}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Statutory MRP (₹) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-2.5 text-slate-400 text-xs">₹</span>
                    <input
                      type="number"
                      min="1"
                      required
                      value={retailMrp}
                      onChange={(e) => setRetailMrp(e.target.value === "" ? "" : Number(e.target.value))}
                      className="w-full text-xs p-2.5 pl-7 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Marketplace Selling Price (₹) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-2.5 top-2.5 text-emerald-700 text-xs font-bold">₹</span>
                    <input
                      type="number"
                      min="1"
                      required
                      value={sellingPrice}
                      onChange={(e) => setSellingPrice(e.target.value === "" ? "" : Number(e.target.value))}
                      className="w-full text-xs p-2.5 pl-7 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden font-bold text-emerald-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Base MOQ (Wholesale/Retail) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={baseMoq}
                    onChange={(e) => setBaseMoq(Number(e.target.value))}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Commercial Summary Banner */}
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
                <div className="flex justify-between text-slate-600">
                  <span>Consumer Discount Margin:</span>
                  <span className="font-bold text-emerald-700">
                    {retailMrp && sellingPrice && Number(retailMrp) > Number(sellingPrice)
                      ? `${Math.round(((Number(retailMrp) - Number(sellingPrice)) / Number(retailMrp)) * 100)}% OFF`
                      : "0%"}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>B2B 5x Tier Bulk Wholesale Discount:</span>
                  <span className="font-semibold text-slate-800">8.0% pre-configured</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Statutory AYUSH & Rule 161 */}
          {activeTab === "compliance" && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    State AYUSH Mfg License Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={ayushLicenseNo}
                    onChange={(e) => setAyushLicenseNo(e.target.value)}
                    placeholder="e.g. AYU-KL-MFG-2021-049"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Authoritative Classical Reference Text
                  </label>
                  <input
                    type="text"
                    value={classicalReference}
                    onChange={(e) => setClassicalReference(e.target.value)}
                    placeholder="e.g. Bhaishajya Ratnavali, Vatavyadhi Chikitsa"
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Schedule E(1) Toggle */}
              <div className="border border-red-200 rounded-xl p-4 bg-red-50/40 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-red-900 flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      Schedule E(1) Poisonous Botanical Herb Declaration
                    </span>
                    <p className="text-[11px] text-red-700 mt-0.5">
                      Declare if formulation contains Vatsanabha, Dhattura, Bhang, Kupilu, Ahiphena, or Arka.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={containsScheduleE1}
                      onChange={(e) => setContainsScheduleE1(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>

                {containsScheduleE1 && (
                  <div className="space-y-2 pt-2 border-t border-red-200">
                    <label className="block text-xs font-bold text-red-800">
                      Poison Herb Name &amp; Rule 161 Red Caution Border Required Text *
                    </label>
                    <input
                      type="text"
                      required
                      value={scheduleE1Notes}
                      onChange={(e) => setScheduleE1Notes(e.target.value)}
                      placeholder="e.g. Vatsanabha (Aconitum chasmanthum) - CAUTION: To be taken under medical supervision only"
                      className="w-full text-xs p-2.5 bg-white border border-red-300 rounded-lg text-red-900 focus:ring-2 focus:ring-red-600 focus:outline-hidden"
                    />
                    <div className="text-[11px] text-red-700 bg-red-100/70 p-2 rounded-lg">
                      <strong>Statutory Requirement (Rule 161):</strong> Package label must carry a conspicuous vertical red line on the left side and caution warning in both Hindi and English.
                    </div>
                  </div>
                )}
              </div>

              {/* Publication Status Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Catalog Listing Decision
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label
                    className={`p-3 border rounded-xl cursor-pointer transition-all flex items-center gap-2.5 ${
                      status === "PUBLISHED"
                        ? "bg-emerald-50 border-emerald-600 text-emerald-900 shadow-xs"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="prod_status"
                      value="PUBLISHED"
                      checked={status === "PUBLISHED"}
                      onChange={() => setStatus("PUBLISHED")}
                      className="text-emerald-700"
                    />
                    <div>
                      <div className="text-xs font-bold">Publish Immediately</div>
                      <div className="text-[10px] text-slate-500">Live on public storefront and moderation table</div>
                    </div>
                  </label>

                  <label
                    className={`p-3 border rounded-xl cursor-pointer transition-all flex items-center gap-2.5 ${
                      status === "UNDER_REVIEW"
                        ? "bg-amber-50 border-amber-600 text-amber-900 shadow-xs"
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="prod_status"
                      value="UNDER_REVIEW"
                      checked={status === "UNDER_REVIEW"}
                      onChange={() => setStatus("UNDER_REVIEW")}
                      className="text-amber-700"
                    />
                    <div>
                      <div className="text-xs font-bold">Place in Under Review Queue</div>
                      <div className="text-[10px] text-slate-500">Awaiting secondary Vaidya audit sign-off</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: NABL Quality COA */}
          {activeTab === "nabl" && (
            <div className="space-y-4 animate-in fade-in duration-100">
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>
                  AyurSetu enforces NABL batch testing certification for all active marketplace formulations.
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Batch Identification No *
                  </label>
                  <input
                    type="text"
                    required
                    value={batchNumber}
                    onChange={(e) => setBatchNumber(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    NABL Laboratory Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={nablLabName}
                    onChange={(e) => setNablLabName(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    COA Test Report Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={nablReportNo}
                    onChange={(e) => setNablReportNo(e.target.value)}
                    className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-700 focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              {/* COA Test Parameter Checkboxes */}
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Mandatory Statutory Test Clearance Pass
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <label className="flex items-center gap-2 p-2.5 bg-white border border-slate-200 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={heavyMetalsPass}
                      onChange={(e) => setHeavyMetalsPass(e.target.checked)}
                      className="rounded-sm text-emerald-700 focus:ring-emerald-700"
                    />
                    <span className="text-xs font-medium text-slate-800 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Heavy Metals (&lt; API limits)
                    </span>
                  </label>

                  <label className="flex items-center gap-2 p-2.5 bg-white border border-slate-200 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={microbiologicalPass}
                      onChange={(e) => setMicrobiologicalPass(e.target.checked)}
                      className="rounded-sm text-emerald-700 focus:ring-emerald-700"
                    />
                    <span className="text-xs font-medium text-slate-800 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Microbial Bioburden
                    </span>
                  </label>

                  <label className="flex items-center gap-2 p-2.5 bg-white border border-slate-200 rounded-lg cursor-pointer">
                    <input
                      type="checkbox"
                      checked={pesticideResiduesPass}
                      onChange={(e) => setPesticideResiduesPass(e.target.checked)}
                      className="rounded-sm text-emerald-700 focus:ring-emerald-700"
                    />
                    <span className="text-xs font-medium text-slate-800 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                      Pesticide Residues Pass
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Modal Footer Actions */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>

            <div className="flex items-center gap-2">
              {activeTab !== "basics" && (
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab === "nabl") setActiveTab("compliance");
                    else if (activeTab === "compliance") setActiveTab("commercials");
                    else if (activeTab === "commercials") setActiveTab("basics");
                  }}
                  className="px-3 py-2 border border-slate-200 text-slate-600 text-xs font-semibold rounded-lg hover:bg-slate-50"
                >
                  Back
                </button>
              )}

              {activeTab !== "nabl" ? (
                <button
                  type="button"
                  onClick={() => {
                    if (activeTab === "basics") setActiveTab("commercials");
                    else if (activeTab === "commercials") setActiveTab("compliance");
                    else if (activeTab === "compliance") setActiveTab("nabl");
                  }}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg transition-colors"
                >
                  Next Step &rarr;
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold shadow-md flex items-center gap-2 transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Creating Formulation...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      Upload &amp; Register Formulation
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

