"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  UserCircle2,
  Package,
  TicketPercent,
  MapPin,
  Heart,
  Bell,
  LogOut,
  ChevronDown,
  BookOpen,
  LifeBuoy,
  MessageSquare,
  Handshake,
  Factory,
  type LucideIcon,
} from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { logout } from "@/lib/api/auth";

type Item = { label: string; href: string; icon: LucideIcon };

const ACCOUNT_ITEMS: Item[] = [
  { label: "My Profile", href: "/account", icon: UserCircle2 },
  { label: "Orders", href: "/account/orders", icon: Package },
  { label: "Coupons", href: "/account/coupons", icon: TicketPercent },
  { label: "Saved Addresses", href: "/account/addresses", icon: MapPin },
  { label: "Wishlist", href: "/account/wishlist", icon: Heart },
  { label: "Notifications", href: "/account/notifications", icon: Bell },
];

const SITE_ITEMS: Item[] = [
  {
    label: "Track Wholesale Enquiry",
    href: "/distributors/track",
    icon: Handshake,
  },
  { label: "Knowledge Hub", href: "/knowledge", icon: BookOpen },
  { label: "Help Centre", href: "/help", icon: LifeBuoy },
  { label: "Contact Support", href: "/contact", icon: MessageSquare },
];

export function UserMenu() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isSeller = user?.role === "MANUFACTURER_ADMIN";
  const siteItems = isSeller
    ? SITE_ITEMS
    : [
        ...SITE_ITEMS,
        { label: "Sell on AyurSetu", href: "/manufacturers", icon: Factory },
      ];

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpen = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hoverClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  };

  const onLogout = async () => {
    setOpen(false);
    await logout().catch(() => undefined);
    router.replace("/");
  };

  const renderItem = (item: Item) => (
    <Link
      key={item.href}
      href={item.href}
      className="um-item"
      role="menuitem"
      onClick={() => setOpen(false)}
    >
      <item.icon className="um-icon" strokeWidth={1.8} />
      <span>{item.label}</span>
    </Link>
  );

  return (
    <div
      className="um"
      ref={ref}
      onMouseEnter={hoverOpen}
      onMouseLeave={hoverClose}
    >
      <button
        type="button"
        className="h-login-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <User className="h-btn-icon" strokeWidth={2} />
        <span>{user?.firstName || "My Account"}</span>
        <ChevronDown className="um-chevron" strokeWidth={2} data-open={open} />
      </button>

      {open && (
        <div className="um-panel">
          <div className="um-box" role="menu">
            <div className="um-title">Your Account</div>
            {ACCOUNT_ITEMS.map(renderItem)}
            <div className="um-sep" />
            <div className="um-sub">More on AyurSetu</div>
            {siteItems.map(renderItem)}
            <div className="um-sep" />
            <button
              type="button"
              className="um-item"
              role="menuitem"
              onClick={onLogout}
            >
              <LogOut className="um-icon" strokeWidth={1.8} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
