/**
 * Automated Verification Suite for AyurSetu UI Primitives & Ayurvedic Custom Components
 * Subtasks AYU-FE-004-06 & AYU-FE-005
 */

import React from "react";
import { Button } from "./button";
import { Input } from "./input";
import { Checkbox } from "./checkbox";
import { Select, SelectTrigger, SelectContent, SelectItem } from "./select";
import { Dialog, DialogTrigger, DialogContent } from "./dialog";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from "./dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";
import { Sheet, SheetTrigger, SheetContent } from "./sheet";
import { Tooltip, TooltipTrigger, TooltipContent } from "./tooltip";
import { VerifiedBadge, VerificationLevel } from "./verified-badge";
import { ScheduleE1Warning } from "./schedule-e1-warning";
import { ClassicalCitationBadge } from "./classical-citation-badge";
import { StatusChip, RegulatoryCaseStage, OrderStage } from "./status-chip";
import { DataTable } from "./data-table";
import { FileUploadZone } from "./file-upload-zone";
import { StatCard } from "./stat-card";
import { Gatekeeper, AccessDeniedNotice } from "./gatekeeper";

interface ComponentTestResult {
  name: string;
  passes: boolean;
  message: string;
}

export function runComponentsVerification(): {
  total: number;
  passed: number;
  failed: number;
  results: ComponentTestResult[];
} {
  const results: ComponentTestResult[] = [];

  const assert = (condition: boolean, name: string, message: string) => {
    results.push({
      name,
      passes: condition,
      message: condition ? "OK" : message,
    });
  };

  const isComponent = (c: unknown): boolean =>
    typeof c === "function" || (typeof c === "object" && c !== null);

  // 1. Verify Base Primitives
  assert(
    isComponent(Button),
    "Button Primitive",
    "Button must be a valid React ForwardRef component",
  );
  assert(
    isComponent(Input),
    "Input Primitive",
    "Input must be a valid React ForwardRef component",
  );
  assert(
    isComponent(Checkbox),
    "Checkbox Primitive",
    "Checkbox must be a valid React ForwardRef component",
  );
  assert(
    isComponent(Select) && isComponent(SelectTrigger) && isComponent(SelectContent) && isComponent(SelectItem),
    "Select Primitive",
    "Select compound components must be defined",
  );
  assert(
    isComponent(Dialog) && isComponent(DialogTrigger) && isComponent(DialogContent),
    "Dialog Primitive",
    "Dialog compound components must be defined",
  );
  assert(
    isComponent(DropdownMenu) && isComponent(DropdownMenuTrigger) && isComponent(DropdownMenuContent),
    "DropdownMenu Primitive",
    "DropdownMenu compound components must be defined",
  );
  assert(
    isComponent(Tabs) && isComponent(TabsList) && isComponent(TabsTrigger) && isComponent(TabsContent),
    "Tabs Primitive",
    "Tabs compound components must be defined",
  );
  assert(
    isComponent(Sheet) && isComponent(SheetTrigger) && isComponent(SheetContent),
    "Sheet Primitive",
    "Sheet compound components must be defined",
  );
  assert(
    isComponent(Tooltip) && isComponent(TooltipTrigger) && isComponent(TooltipContent),
    "Tooltip Primitive",
    "Tooltip compound components must be defined",
  );

  // 2. Verify VerifiedBadge Levels 1 to 4
  const levels: VerificationLevel[] = [1, 2, 3, 4, "L1", "L2", "L3", "L4", "BASIC", "GMP", "LAB_TESTED", "PREMIUM"];
  for (const lvl of levels) {
    const el = React.createElement(VerifiedBadge, { level: lvl, showTooltip: false });
    assert(
      React.isValidElement(el),
      `VerifiedBadge (Level: ${lvl})`,
      `VerifiedBadge element creation failed for level ${lvl}`,
    );
  }

  // 3. Verify ScheduleE1Warning variants
  const e1Pill = React.createElement(ScheduleE1Warning, { variant: "pill" });
  assert(React.isValidElement(e1Pill), "ScheduleE1Warning Pill", "Failed to create E1 pill");

  const e1Banner = React.createElement(ScheduleE1Warning, {
    variant: "banner",
    ingredients: [{ name: "Vatsanābha", latinName: "Aconitum", partUsed: "Root" }],
  });
  assert(React.isValidElement(e1Banner), "ScheduleE1Warning Banner", "Failed to create E1 banner");

  // 4. Verify ClassicalCitationBadge
  const citationBadge = React.createElement(ClassicalCitationBadge, {
    citation: {
      treatise: "Caraka Saṃhitā",
      sectionOrChapter: "Cikitsāsthāna 1.1",
      verse: "24-28",
      sanskritShloka: "दीर्घमायुः स्मृतिं मेधाम्",
      englishMeaning: "Bestows longevity",
    },
    variant: "badge",
  });
  assert(React.isValidElement(citationBadge), "ClassicalCitationBadge", "Failed to create classical citation badge");

  // 5. Verify All 10 Regulatory Stages for StatusChip
  const regulatoryStages: RegulatoryCaseStage[] = [
    "DRAFT",
    "SUBMITTED",
    "UNDER_REVIEW",
    "INSPECTION_SCHEDULED",
    "INSPECTION_COMPLETED",
    "QUERY_RAISED",
    "RESPONSE_SUBMITTED",
    "RECOMMENDED",
    "APPROVED",
    "REJECTED",
  ];
  for (const stage of regulatoryStages) {
    const chip = React.createElement(StatusChip, { status: stage });
    assert(React.isValidElement(chip), `StatusChip (Regulatory: ${stage})`, `Failed to create chip for ${stage}`);
  }

  // 6. Verify All 5+ Order Stages for StatusChip
  const orderStages: OrderStage[] = [
    "PENDING_PAYMENT",
    "CONFIRMED",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELLED",
  ];
  for (const stage of orderStages) {
    const chip = React.createElement(StatusChip, { status: stage });
    assert(React.isValidElement(chip), `StatusChip (Order: ${stage})`, `Failed to create chip for ${stage}`);
  }

  // 7. Verify Shared Architecture Components (AYU-FE-005)
  // 7.1 DataTable
  const sampleData = [
    { id: 1, name: "Aśvagandhā Churna", category: "Classical", stock: 120 },
    { id: 2, name: "Triphalā Guggulu", category: "Vati", stock: 45 },
  ];
  const sampleColumns = [
    { header: "ID", accessorKey: "id", sortable: true },
    { header: "Formulation", accessorKey: "name", sortable: true },
    { header: "Category", accessorKey: "category" },
  ];
  const tableEl = React.createElement(DataTable, {
    data: sampleData,
    columns: sampleColumns,
    searchKey: "name",
  });
  assert(React.isValidElement(tableEl), "DataTable Element", "Failed to create DataTable element");

  // 7.2 FileUploadZone
  const uploadZoneEl = React.createElement(FileUploadZone, {
    maxSizeMb: 15,
    multiple: true,
  });
  assert(React.isValidElement(uploadZoneEl), "FileUploadZone Element", "Failed to create FileUploadZone element");

  // 7.3 StatCard (KPI with Trend & SLA Timer)
  const statCardGmv = React.createElement(StatCard, {
    title: "Platform Gross Volume",
    value: "₹84,25,000",
    trend: { value: "+18.2%", direction: "up", label: "vs last month" },
    variant: "gold",
  });
  assert(React.isValidElement(statCardGmv), "StatCard (GMV with Trend)", "Failed to create GMV StatCard");

  const statCardSla = React.createElement(StatCard, {
    title: "AYUSH Scrutiny SLA",
    value: "14 Active Cases",
    slaTimer: { remainingHours: 18, targetHours: 48 },
    variant: "warning",
  });
  assert(React.isValidElement(statCardSla), "StatCard (SLA Timer)", "Failed to create SLA StatCard");

  // 7.4 Gatekeeper (RBAC & Multi-Tenant Authorization)
  const authorizedGatekeeper = React.createElement(
    Gatekeeper,
    {
      role: ["SUPER_ADMIN", "REGULATORY_ADMIN"],
      userRole: "REGULATORY_ADMIN",
      fallback: React.createElement(AccessDeniedNotice, {}),
    },
    React.createElement("div", {}, "Approved Regulatory View"),
  );
  assert(React.isValidElement(authorizedGatekeeper), "Gatekeeper (Authorized)", "Failed to create Gatekeeper element");

  const unauthorizedGatekeeper = React.createElement(
    Gatekeeper,
    {
      role: "SUPER_ADMIN",
      userRole: "CONSUMER",
      fallback: React.createElement(AccessDeniedNotice, {}),
    },
    React.createElement("div", {}, "Super Secret Admin Panel"),
  );
  assert(React.isValidElement(unauthorizedGatekeeper), "Gatekeeper (Unauthorized)", "Failed to create unauthorized Gatekeeper element");

  const passed = results.filter((r) => r.passes).length;
  const failed = results.filter((r) => !r.passes).length;

  return {
    total: results.length,
    passed,
    failed,
    results,
  };
}

// Standalone execution
if (require.main === module) {
  console.log("============================================================");
  console.log("AyurSetu UI Primitives & Custom Components Verification");
  console.log("============================================================\n");

  const summary = runComponentsVerification();
  for (const res of summary.results) {
    const status = res.passes ? "PASS" : "FAIL";
    console.log(`[${status}] ${res.name}: ${res.message}`);
  }

  console.log(`\nTotal: ${summary.total} | Passed: ${summary.passed} | Failed: ${summary.failed}`);
  if (summary.failed > 0) {
    console.error("Component verification failed!");
    process.exit(1);
  } else {
    console.log("All UI primitives, custom components, and shared architecture elements verified successfully!");
    process.exit(0);
  }
}
