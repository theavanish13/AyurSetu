"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CLASSIFICATION_QUESTIONS,
  evaluateClassification,
  ClassificationResult,
} from "@/lib/services-data";
import { Icon } from "@/components/shared/icons-sprite";
import { ConsultationModal } from "@/components/services/consultation-modal";

export default function ClassificationCheckerPage() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [modalOpen, setModalOpen] = useState(false);

  const totalQuestions = CLASSIFICATION_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const isComplete = totalQuestions === answeredCount;

  const result: ClassificationResult | null = isComplete
    ? evaluateClassification(answers)
    : null;

  const handleSelectOption = (key: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <div className="classification-checker-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="ph-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">AYUSH Services</Link>
              <span>/</span>
              <span aria-current="page">Classification Checker</span>
            </nav>

            <span className="eyebrow">Free Regulatory Tool</span>
            <h1>Which pathway does my product follow?</h1>
            <p className="lead">
              Answer four quick statutory questions to get an indicative regulatory category for your herbal formulation before you spend on licensing or packaging artwork.
            </p>
          </div>

          <div className="ph-img">
            <div
              style={{
                width: "100%",
                aspectRatio: "4/3",
                borderRadius: "20px",
                background: "linear-gradient(135deg, var(--forest) 0%, #1e3a29 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                padding: "32px",
                textAlign: "center",
                boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                <Icon name="scale" style={{ width: "42px", height: "42px", color: "var(--gold)" }} />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#fff" }}>
                Diagnostic Statutory Algorithm
              </h3>
              <p style={{ fontSize: "13px", opacity: 0.85, marginTop: "6px", maxWidth: "280px" }}>
                Harmonized with Drugs &amp; Cosmetics Rules and FSSAI 2016 regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tool Grid */}
      <section className="band">
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 420px",
            gap: "36px",
            alignItems: "start",
          }}
          id="clsGrid"
        >
          {/* Questions Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", minWidth: 0 }}>
            {CLASSIFICATION_QUESTIONS.map((q, idx) => {
              const currentVal = answers[q.key];
              return (
                <div key={q.key} className="card" style={{ padding: "24px", gap: "12px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "700",
                      letterSpacing: "0.08em",
                      color: "var(--muted)",
                      textTransform: "uppercase",
                    }}
                  >
                    QUESTION {idx + 1} OF {totalQuestions}
                  </span>

                  <h3 style={{ fontSize: "18px", color: "var(--ink)", margin: "4px 0 10px" }}>
                    {q.title}
                  </h3>

                  <div className="roles" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "10px" }}>
                    {q.options.map((opt) => {
                      const isSelected = currentVal === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          className={`role ${isSelected ? "on" : ""}`}
                          onClick={() => handleSelectOption(q.key, opt.value)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "12px 16px",
                            textAlign: "left",
                            borderRadius: "10px",
                            border: isSelected ? "2px solid var(--forest)" : "1px solid var(--line)",
                            background: isSelected ? "var(--cream)" : "#fff",
                            cursor: "pointer",
                            transition: "all 0.15s ease",
                          }}
                        >
                          <Icon
                            name={isSelected ? "check" : "info"}
                            style={{
                              width: "18px",
                              height: "18px",
                              color: isSelected ? "var(--forest)" : "var(--muted)",
                              flexShrink: 0,
                            }}
                          />
                          <span style={{ fontWeight: isSelected ? "700" : "500", fontSize: "13.5px", color: "var(--ink)" }}>
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Result Sticky Aside */}
          <aside
            className="card"
            style={{
              position: "sticky",
              top: "140px",
              padding: "28px",
              gap: "18px",
              border: `2px solid ${result ? "var(--forest)" : "var(--line)"}`,
              transition: "border-color 0.2s ease",
            }}
          >
            {result ? (
              /* Indicative Result Card */
              <>
                <span className="chip" style={{ alignSelf: "flex-start", background: "var(--cream)", color: "var(--forest)", fontWeight: "700" }}>
                  Indicative Result
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "4px" }}>
                  <div className="ibox" style={{ width: "48px", height: "48px", borderRadius: "12px" }}>
                    <Icon name={result.icon} />
                  </div>
                  <h2 style={{ fontSize: "24px", margin: 0, color: "var(--forest)" }}>
                    {result.title}
                  </h2>
                </div>

                <p style={{ fontSize: "14px", lineHeight: "1.6", color: "var(--ink)" }}>
                  {result.summary}
                </p>

                <div
                  style={{
                    background: "var(--mist)",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "var(--ink)",
                    border: "1px solid var(--line)",
                  }}
                >
                  <strong style={{ display: "block", color: "var(--forest)", marginBottom: "4px" }}>
                    Applicable Statutory Framework:
                  </strong>
                  {result.framework}
                </div>

                <div className="notice" style={{ fontSize: "12px", lineHeight: "1.5" }}>
                  <Icon name="info" />
                  <span>
                    This is indicative guidance, not a final legal clearance. The legal status depends on the complete quantitative formulation, botanical Latin names, and label claims.
                  </span>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-block"
                  onClick={() => setModalOpen(true)}
                >
                  Get a Written Legal Opinion (₹{result.fee.toLocaleString("en-IN")}) <Icon name="arrow" />
                </button>

                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  onClick={handleReset}
                >
                  Start Again
                </button>
              </>
            ) : (
              /* Incomplete Progress Card */
              <>
                <h3>Your Pathway Result</h3>
                <p className="muted" style={{ fontSize: "13px" }}>
                  Answer all {totalQuestions} questions on the left to determine whether your product qualifies as an Ayurvedic medicine, health supplement, or cosmetic.
                </p>

                {/* Progress Bar */}
                <div style={{ marginTop: "8px" }}>
                  <div style={{ height: "8px", background: "var(--mist)", borderRadius: "6px", overflow: "hidden" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${(answeredCount / totalQuestions) * 100}%`,
                        background: "var(--forest)",
                        transition: "width 0.3s ease",
                      }}
                    />
                  </div>
                  <span className="muted" style={{ fontSize: "12px", display: "block", marginTop: "8px" }}>
                    {answeredCount} of {totalQuestions} questions answered
                  </span>
                </div>

                <div className="notice green" style={{ fontSize: "12.5px", marginTop: "12px" }}>
                  <Icon name="info" />
                  <span>
                    Need immediate advice? Our written{" "}
                    <Link href="/services/product-classification" style={{ textDecoration: "underline", fontWeight: "700" }}>
                      Product Classification Service
                    </Link>{" "}
                    provides an expert Vaidya legal monograph within 3 working days.
                  </span>
                </div>
              </>
            )}
          </aside>
        </div>
      </section>

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedService={result?.recommendedServiceSlug || "product-classification"}
        prefilledNotes={
          result
            ? `Classification Checker Result: ${result.title} (${result.framework}). Answers: Purpose=${answers.purpose}, Basis=${answers.basis}, Use=${answers.use}, Claims=${answers.claims}`
            : undefined
        }
      />
    </div>
  );
}

