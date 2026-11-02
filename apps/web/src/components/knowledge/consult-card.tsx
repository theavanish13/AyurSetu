"use client";

import React, { useState } from "react";
import { ConsultationModal } from "@/components/services/consultation-modal";
import { REGULATORY_SERVICES } from "@/lib/services-data";

export function ConsultCard({
  articleTitle,
  categoryLabel,
  serviceSlug,
}: {
  articleTitle: string;
  categoryLabel: string;
  serviceSlug: string | null;
}) {
  const [open, setOpen] = useState(false);
  // Only preselect a service the web app actually knows about.
  const preselected = REGULATORY_SERVICES.some((s) => s.slug === serviceSlug) ? (serviceSlug as string) : undefined;

  return (
    <>
      <div className="card">
        <h3>Talk to a consultant</h3>
        <p>Get help applying this to your product.</p>
        <button type="button" className="btn btn-primary btn-block" onClick={() => setOpen(true)}>
          Book a Consultation
        </button>
      </div>
      <ConsultationModal
        isOpen={open}
        onClose={() => setOpen(false)}
        preselectedService={preselected}
        prefilledNotes={`Knowledge Hub (${categoryLabel}): ${articleTitle}`}
      />
    </>
  );
}
