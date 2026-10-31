"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";

export function BottomNav() {
  const { cart, setDrawerOpen } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  useEffect(() => {
    setMounted(true);
    const updateActive = () => {
      const hash = window.location.hash || "#home";
      if (hash.startsWith("#shop") || hash.startsWith("#product")) setActiveTab("shop");
      else if (hash.startsWith("#services") || hash.startsWith("#service") || hash.startsWith("#classify") || hash.startsWith("#track")) setActiveTab("services");
      else if (hash.startsWith("#cart")) setActiveTab("cart");
      else if (hash.startsWith("#account") || hash.startsWith("#login") || hash.startsWith("#ordertrack")) setActiveTab("account");
      else setActiveTab("home");
    };
    updateActive();
    window.addEventListener("hashchange", updateActive);
    return () => window.removeEventListener("hashchange", updateActive);
  }, []);

  const cartCount = mounted
    ? Object.values(cart).reduce((total, qty) => total + qty, 0)
    : 0;

  return (
    <nav className="bnav" aria-label="Quick navigation">
      <Link
        href="#home"
        data-b="home"
        className={activeTab === "home" ? "on" : ""}
      >
        <Icon name="leaf" />
        Home
      </Link>

      <Link
        href="#shop"
        data-b="shop product search"
        className={activeTab === "shop" ? "on" : ""}
      >
        <Icon name="store" />
        Shop
      </Link>

      <Link
        href="#services"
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

