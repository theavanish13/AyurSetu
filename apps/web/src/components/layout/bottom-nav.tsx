"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";

export function BottomNav() {
  const pathname = usePathname();
  const { cart, setDrawerOpen } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    setMounted(true);
    if (pathname.startsWith("/shop") || pathname.startsWith("/products")) {
      setActiveTab("shop");
    } else if (pathname.startsWith("/services")) {
      setActiveTab("services");
    } else if (pathname === "/") {
      setActiveTab("home");
    }
  }, [pathname]);

  const cartCount = mounted
    ? Object.values(cart).reduce((total, qty) => total + qty, 0)
    : 0;

  return (
    <nav className="bnav" aria-label="Quick navigation">
      <Link
        href="/"
        data-b="home"
        className={activeTab === "home" ? "on" : ""}
      >
        <Icon name="leaf" />
        Home
      </Link>

      <Link
        href="/shop"
        data-b="shop product search"
        className={activeTab === "shop" ? "on" : ""}
      >
        <Icon name="store" />
        Shop
      </Link>

      <Link
        href="/services"
        data-b="services service classify track"
        className={activeTab === "services" ? "on" : ""}
      >
        <Icon name="doccheck" />
        Services
      </Link>

      <a
        href="#cart"
        data-b="cart"
        className={activeTab === "cart" ? "on" : ""}
        onClick={(e) => {
          e.preventDefault();
          setDrawerOpen(true);
        }}
      >
        <Icon name="cart" />
        Cart
        {mounted && cartCount > 0 && (
          <span className="count" id="bnavCart">
            {cartCount}
          </span>
        )}
      </a>

      <Link
        href="#account"
        data-b="account login ordertrack"
        className={activeTab === "account" ? "on" : ""}
      >
        <Icon name="user" />
        Account
      </Link>
    </nav>
  );
}

