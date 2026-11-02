import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { TrackEnquiry } from "@/components/distributors/track-enquiry";

export const metadata: Metadata = {
  title: "Track a wholesale enquiry · AyurSetu",
  description: "Check the status of your wholesale enquiry, compare supplier quotes and accept the one that suits you.",
};

interface TrackPageProps {
  searchParams: Promise<{ ref?: string }>;
}

export default async function TrackWholesalePage({ searchParams }: TrackPageProps) {
  const { ref } = await searchParams;
  return (
    <>
      <section className="page-hero warm">
        <div className="wrap" style={{ gridTemplateColumns: "1fr", paddingBlock: "44px 36px" }}>
          <div className="ph-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/distributors">Distributors</Link>
              <span>/</span>
              <span aria-current="page">Track enquiry</span>
            </nav>
            <h1>Track your wholesale enquiry</h1>
            <p className="lead">Enter the reference we gave you and the mobile number you used. You can compare supplier quotes and accept one here.</p>
          </div>
        </div>
      </section>
      <section className="band tight">
        <div className="wrap" style={{ maxWidth: 1080 }}>
          <TrackEnquiry initialRef={ref?.slice(0, 20) ?? ""} />
        </div>
      </section>
    </>
  );
}
