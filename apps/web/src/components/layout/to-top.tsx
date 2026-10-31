"use client";

import React, { useEffect, useState } from "react";
import { Icon } from "@/components/shared/icons-sprite";

export function ToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      className={`to-top ${visible ? "show" : ""}`}
      id="toTop"
      aria-label="Back to top"
      onClick={scrollToTop}
    >
      <Icon name="arrow" />
    </button>
  );
}

