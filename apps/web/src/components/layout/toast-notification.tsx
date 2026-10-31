"use client";

import React from "react";
import { Icon } from "@/components/shared/icons-sprite";
import { useAppStore } from "@/stores/app-store";

export function ToastNotification() {
  const { toastMessage } = useAppStore();

  return (
    <div className={`toast ${toastMessage ? "show" : ""}`} id="toast">
      <Icon name="check" />
      <span id="toastMsg">{toastMessage || ""}</span>
    </div>
  );
}

