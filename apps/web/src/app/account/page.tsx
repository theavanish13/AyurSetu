"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/shared/icons-sprite";
import { FormNotice } from "@/components/auth/auth-shell";
import { OtpField } from "@/components/auth/otp-field";
import { fetchMe, logout, requestOtp, verifyContact, type AuthUser } from "@/lib/api/auth";
import { describeApiError } from "@/lib/api/errors";

const ROLE_LABELS: Record<string, string> = {
  CONSUMER: "Customer",
  MANUFACTURER_ADMIN: "Manufacturer / brand owner",
  DISTRIBUTOR_ADMIN: "Distributor",
};

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState<string | null>(null);

  const [verifying, setVerifying] = useState<"email" | "phone" | null>(null);
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState<string | undefined>();
  const [resendKey, setResendKey] = useState(0);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetchMe()
      .then(setUser)
      .catch((err) => {
        const { offline, message } = describeApiError(err);
        if (offline) {
          setPageError(message);
        } else {
          router.replace("/login?next=/account");
        }
      })
      .finally(() => setLoading(false));
  }, [router]);

  const startVerify = async (channel: "email" | "phone") => {
    if (!user) return;
    const identifier = channel === "email" ? user.email : user.phone;
    if (!identifier) return;
    setVerifying(channel);
    setCode("");
    setVerifyError(null);
    try {
      const res = await requestOtp(identifier, "VERIFY");
      setDevCode(res.devCode);
      setResendKey((k) => k + 1);
    } catch (err) {
      setVerifyError(describeApiError(err).message);
    }
  };

  const confirmVerify = async () => {
    if (!user || !verifying) return;
    const identifier = verifying === "email" ? user.email : user.phone!;
    setBusy(true);
    setVerifyError(null);
    try {
      const res = await verifyContact(identifier, code);
      setUser(res.user);
      setVerifying(null);
    } catch (err) {
      setVerifyError(describeApiError(err).message);
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await logout().catch(() => undefined);
    router.push("/");
  };

  if (loading) {
    return (
      <section className="band">
        <div className="wrap muted">Loading your account…</div>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="band">
        <div className="wrap" style={{ maxWidth: "640px" }}>
          <FormNotice>{pageError || "Please log in to view your account."}</FormNotice>
        </div>
      </section>
    );
  }

  const initials = [user.firstName, user.lastName === "-" ? "" : user.lastName]
    .filter(Boolean)
    .map((s) => s![0]!.toUpperCase())
    .join("");
  const isSeller = user.role === "MANUFACTURER_ADMIN";

  return (
    <div className="account-page">
      <section className="band tight bg-mist">
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                background: "var(--forest)",
                color: "#fff",
                display: "grid",
                placeItems: "center",
                font: "700 24px var(--f-display)",
              }}
            >
              {initials || "A"}
            </div>
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span aria-current="page">My Account</span>
              </nav>
              <h1 style={{ fontSize: "32px" }}>Welcome, {user.firstName}</h1>
            </div>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </section>

      <section className="band">
        <div className="wrap grid2" style={{ alignItems: "start" }}>
          <div className="card" style={{ gap: "16px" }}>
            <h3>Profile</h3>
            <div className="kv" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div>
                <span>Name</span>
                <b>{user.name}</b>
              </div>
              <div>
                <span>Account type</span>
                <b>{ROLE_LABELS[user.role] || user.role.replace(/_/g, " ").toLowerCase()}</b>
              </div>
              <div>
                <span>Email</span>
                <b style={{ overflowWrap: "anywhere" }}>{user.email}</b>
              </div>
              <div>
                <span>Mobile</span>
                <b>{user.phone || "—"}</b>
              </div>
              {user.organizationName && (
                <div style={{ gridColumn: "1 / -1" }}>
                  <span>Organization</span>
                  <b>{user.organizationName}</b>
                </div>
              )}
            </div>

            <h3 style={{ marginTop: "8px" }}>Verification</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {(
                [
                  ["email", "Email address", user.emailVerified],
                  ["phone", "Mobile number", user.phoneVerified],
                ] as const
              ).map(([channel, label, verified]) => (
                <div key={channel} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
                  <span>{label}</span>
                  {verified ? (
                    <span className="chip">
                      <Icon name="tick" /> Verified
                    </span>
                  ) : channel === "phone" && !user.phone ? (
                    <span className="chip grey">Not added</span>
                  ) : (
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => startVerify(channel)}>
                      Verify now
                    </button>
                  )}
                </div>
              ))}
            </div>

            {verifying && (
              <div className="card" style={{ background: "var(--mist)", gap: "12px", padding: "18px" }}>
                {verifyError && <FormNotice>{verifyError}</FormNotice>}
                <OtpField
                  id="a-otp"
                  value={code}
                  onChange={setCode}
                  resendKey={resendKey}
                  onResend={() => startVerify(verifying)}
                  sentTo={verifying === "email" ? user.email : user.phone || undefined}
                  devCode={devCode}
                />
                <div style={{ display: "flex", gap: "10px" }}>
                  <button type="button" className="btn btn-primary btn-sm" disabled={busy || code.length !== 6} onClick={confirmVerify}>
                    Confirm
                  </button>
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => setVerifying(null)}>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              ...(isSeller
                ? [["chart", "Seller application", "Check verification status and respond to corrections.", "/manufacturers/track"]]
                : []),
              ["doccheck", "Licensing cases", "Track AYUSH licensing cases and consultant notes.", "/services/track"],
              ["store", "Shop products", "Browse verified Ayurvedic formulations.", "/shop"],
              ["doccheck", "Help Centre & FAQs", "Search answers on licensing, seller rules, returns, and account recovery.", "/help"],
              ["chat", "Contact Support", "Reach our team about an order, case or your account.", "/contact"],
              ...(!isSeller
                ? [["factory", "Sell on AyurSetu", "Register your business as a manufacturer or brand owner.", "/manufacturers"]]
                : []),
            ].map(([icon, title, desc, href]) => (
              <Link key={href} href={href} className="card hover" style={{ flexDirection: "row", gap: "14px", padding: "20px", alignItems: "center" }}>
                <div className="ibox">
                  <Icon name={icon} />
                </div>
                <div style={{ flex: 1 }}>
                  <b>{title}</b>
                  <div className="muted" style={{ fontSize: "13.5px" }}>
                    {desc}
                  </div>
                </div>
                <Icon name="arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
