import React from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";

const DEFAULT_POINTS = [
  "Track licensing cases and documents",
  "Shop verified Ayurvedic products",
  "Wholesale pricing for distributors",
  "Secure, private document vault",
];

interface AuthShellProps {
  title: string;
  lead?: string;
  points?: string[];
  children: React.ReactNode;
}

export function AuthShell({ title, lead, points = DEFAULT_POINTS, children }: AuthShellProps) {
  return (
    <section className="band" style={{ background: "linear-gradient(120deg,#eef5e7,#f6f1e6)" }}>
      <div className="wrap" style={{ maxWidth: "1080px" }}>
        <div className="auth">
          <div className="auth-art">
            <img src="/images/products/hero.webp" alt="" />
            <span className="eyebrow" style={{ alignSelf: "flex-start" }}>
              Welcome to AyurSetu
            </span>
            <h2 style={{ fontSize: "36px" }}>{title}</h2>
            <p style={{ color: "#d3e4d7" }}>
              {lead || "One login for shopping, seller tools, licensing cases and wholesale enquiries."}
            </p>
            <ul className="ilist">
              {points.map((p) => (
                <li key={p}>
                  <Icon name="check" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="auth-form">
            {children}
            <p className="muted" style={{ fontSize: "12.5px", textAlign: "center" }}>
              By continuing you agree to the <Link className="link" href="#legal-terms">Terms</Link> and{" "}
              <Link className="link" href="#legal-privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FormNotice({ kind = "error", children }: { kind?: "error" | "success" | "info"; children: React.ReactNode }) {
  return (
    <div className={`notice ${kind === "error" ? "" : "green"}`} role={kind === "error" ? "alert" : "status"}>
      <Icon name={kind === "success" ? "check" : "info"} />
      <span>{children}</span>
    </div>
  );
}
