"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BarChart3,
  Check,
  CircleHelp,
  FileCheck2,
  Headphones,
  Layers,
  LogOut,
  Mail,
  Pencil,
  Phone,
  ShoppingBag,
  Store,
  User,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { FormNotice } from "@/components/auth/auth-shell";
import { OtpField } from "@/components/auth/otp-field";
import { IMG } from "@/lib/prototype-data";
import { fetchMe, logout, requestOtp, updateProfile, verifyContact, type AuthUser } from "@/lib/api/auth";
import { describeApiError } from "@/lib/api/errors";

const ROLE_LABELS: Record<string, string> = {
  CONSUMER: "Customer",
  MANUFACTURER_ADMIN: "Manufacturer / brand owner",
  DISTRIBUTOR_ADMIN: "Distributor",
};

type QuickLink = { icon: LucideIcon; title: string; desc: string; href: string; wide?: boolean };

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

  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState("");
  const [editMobile, setEditMobile] = useState("");
  const [editError, setEditError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const startEdit = () => {
    if (!user) return;
    setEditName(user.name);
    setEditMobile(user.phone || "");
    setEditError(null);
    setVerifying(null);
    setEditing(true);
  };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const payload: { fullName?: string; mobile?: string } = {};
    if (editName.trim() !== user.name) payload.fullName = editName.trim();
    if (editMobile.trim() && editMobile.trim() !== (user.phone || "")) payload.mobile = editMobile.trim();
    if (!payload.fullName && !payload.mobile) {
      setEditing(false);
      return;
    }
    setSaving(true);
    setEditError(null);
    try {
      setUser(await updateProfile(payload));
      setEditing(false);
    } catch (err) {
      setEditError(describeApiError(err).message);
    } finally {
      setSaving(false);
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

  const links: QuickLink[] = [
    ...(isSeller
      ? [{ icon: BarChart3, title: "Seller application", desc: "Check verification status and respond to corrections.", href: "/manufacturers/track" }]
      : []),
    { icon: FileCheck2, title: "Licensing cases", desc: "Track AYUSH licensing cases and consultant notes.", href: "/services/track" },
    { icon: ShoppingBag, title: "Shop products", desc: "Browse verified Ayurvedic formulations.", href: "/shop" },
    { icon: CircleHelp, title: "Help Centre & FAQs", desc: "Search answers on licensing, seller rules, returns, and account recovery.", href: "/help" },
    { icon: Headphones, title: "Contact Support", desc: "Reach our team about an order, case or your account.", href: "/contact" },
    ...(!isSeller
      ? [{ icon: Store, title: "Sell on AyurSetu", desc: "Register your business as a manufacturer or brand owner.", href: "/manufacturers", wide: true }]
      : []),
  ];

  const details: Array<[LucideIcon, string, string]> = [
    [User, "Name", user.name],
    [Layers, "Account type", ROLE_LABELS[user.role] || user.role.replace(/_/g, " ").toLowerCase()],
    [Mail, "Email", user.email],
    [Phone, "Mobile", user.phone || "—"],
  ];

  return (
    <div className="acct">
      {/* Hero */}
      <section className="acc-hero">
        <div className="wrap acc-hero-in">
          <div className="acc-who">
            <div className="acc-avatar">{initials || "A"}</div>
            <div>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span>/</span>
                <span aria-current="page">My Account</span>
              </nav>
              <h1>Welcome, {user.firstName} <span aria-hidden="true">👋</span></h1>
              <p>Manage your profile, orders, licenses and more from your account.</p>
            </div>
          </div>
          {IMG.cat8 && <img className="acc-hero-art" src={IMG.cat8} alt="" aria-hidden="true" />}
          <button type="button" className="acc-logout" onClick={handleLogout}>
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </section>

      <section className="acc-body">
        <div className="wrap acc-grid">
          {/* Profile & verification */}
          <div className="acc-card acc-profile">
            <div className="acc-card-head">
              <span className="acc-circle">
                <User size={24} />
              </span>
              <div>
                <h2>Profile &amp; Verification</h2>
                <p>Your account details and verification status.</p>
              </div>
            </div>

            <div className="acc-card-body">
              <div className="acc-sec-head">
                <h3>Profile Details</h3>
                {!editing && (
                  <button type="button" className="acc-edit-btn" onClick={startEdit}>
                    <Pencil size={14} /> Edit Profile
                  </button>
                )}
              </div>
              {editing && (
                <form className="acc-edit" onSubmit={saveProfile}>
                  {editError && <FormNotice>{editError}</FormNotice>}
                  <label>
                    Full name
                    <input
                      required
                      minLength={2}
                      maxLength={150}
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      autoComplete="name"
                    />
                  </label>
                  <label>
                    Mobile number
                    <input
                      type="tel"
                      value={editMobile}
                      onChange={(e) => setEditMobile(e.target.value)}
                      placeholder="+91 98765 43210"
                      autoComplete="tel"
                    />
                    <small>Changing your number means you will need to verify it again.</small>
                  </label>
                  <label>
                    Email
                    <input value={user.email} disabled />
                    <small>Email can&apos;t be changed here. Contact support if you need to update it.</small>
                  </label>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
                      {saving ? "Saving…" : "Save changes"}
                    </button>
                    <button type="button" className="btn btn-outline btn-sm" onClick={() => setEditing(false)}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}
              <div className="acc-tiles">
                {details.map(([Icon, label, value]) => (
                  <div className="acc-tile" key={label}>
                    <Icon size={20} />
                    <div>
                      <span>{label}</span>
                      <b>{value}</b>
                    </div>
                  </div>
                ))}
                {user.organizationName && (
                  <div className="acc-tile" style={{ gridColumn: "1 / -1" }}>
                    <Store size={20} />
                    <div>
                      <span>Organization</span>
                      <b>{user.organizationName}</b>
                    </div>
                  </div>
                )}
              </div>

              <h3 className="acc-ver-title">Verification</h3>
              <div className="acc-ver">
                {(
                  [
                    ["email", "Email address", user.emailVerified, Mail],
                    ["phone", "Mobile number", user.phoneVerified, Phone],
                  ] as const
                ).map(([channel, label, verified, Icon]) => (
                  <div className="acc-ver-row" key={channel}>
                    <span className="acc-circle sm">
                      <Icon size={18} />
                    </span>
                    <span className="acc-ver-label">{label}</span>
                    {verified ? (
                      <span className="acc-verified">
                        <Check size={14} /> Verified
                      </span>
                    ) : channel === "phone" && !user.phone ? (
                      <span className="chip grey">Not added</span>
                    ) : (
                      <button type="button" className="acc-verify-btn" onClick={() => startVerify(channel)}>
                        Verify now
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {verifying && (
                <div className="acc-otp">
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
          </div>

          {/* Quick links + promo */}
          <div className="acc-side">
            <div className="acc-links">
              {links.map(({ icon: Icon, title, desc, href, wide }) => (
                <Link key={href} href={href} className={`acc-link${wide ? " wide" : ""}`}>
                  <span className="acc-circle">
                    <Icon size={24} />
                  </span>
                  <span className="acc-link-copy">
                    <b>{title}</b>
                    <small>{desc}</small>
                  </span>
                  <span className="acc-arrow">
                    <ArrowRight size={16} />
                  </span>
                </Link>
              ))}
            </div>

            {!isSeller && (
              <div className="acc-promo">
                <div>
                  <h3>
                    Grow your Ayurvedic business with <span>AyurSetu</span>
                  </h3>
                  <p>List products, manage compliance and reach a nationwide AYUSH network.</p>
                  <Link href="/manufacturers" className="btn btn-primary">
                    Become a Seller <ArrowRight size={16} />
                  </Link>
                </div>
                {IMG.p2 && <img src={IMG.p2} alt="" aria-hidden="true" />}
              </div>
            )}
            {isSeller && (
              <div className="acc-promo">
                <div>
                  <h3>
                    Your seller workspace on <span>AyurSetu</span>
                  </h3>
                  <p>Track your application, respond to corrections and manage compliance.</p>
                  <Link href="/manufacturers/track" className="btn btn-primary">
                    Track application <UserCheck size={16} />
                  </Link>
                </div>
                {IMG.p2 && <img src={IMG.p2} alt="" aria-hidden="true" />}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
