"use client";

import * as React from "react";
import { Button } from "./button";
import { Input } from "./input";
import { Checkbox } from "./checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";
import { VerifiedBadge } from "./verified-badge";
import { ScheduleE1Warning } from "./schedule-e1-warning";
import { ClassicalCitationBadge } from "./classical-citation-badge";
import { StatusChip, RegulatoryCaseStage, OrderStage } from "./status-chip";

const REGULATORY_STAGES: RegulatoryCaseStage[] = [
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

const ORDER_STAGES: OrderStage[] = [
  "PENDING_PAYMENT",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

export function ComponentShowcase() {
  return (
    <div className="p-8 max-w-6xl mx-auto space-y-10 bg-[#faf6ef] min-h-screen font-['Figtree',sans-serif] text-[#0f2a1e]">
      {/* Header */}
      <div className="border-b border-[#e2e9df] pb-6">
        <h1 className="font-['Lora',Georgia,serif] text-3xl font-bold text-[#0d3d29]">
          AyurSetu UI Primitives &amp; Authentic Ayurvedic Components
        </h1>
        <p className="text-sm text-[#5a6a60] mt-1">
          Compliant with AYUSH regulatory norms (Drugs &amp; Cosmetics Act 1940, Schedule T, Schedule E1, Rule 161).
        </p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="ayurvedic" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="ayurvedic">Ayurvedic Custom Components</TabsTrigger>
          <TabsTrigger value="primitives">Base shadcn/ui Primitives</TabsTrigger>
        </TabsList>

        {/* Tab 1: Ayurvedic Custom Components */}
        <TabsContent value="ayurvedic" className="space-y-8 mt-6">
          {/* 1. VerifiedBadge Level 1-4 */}
          <section className="bg-white p-6 rounded-[14px] border border-[#e2e9df] shadow-sm space-y-4">
            <div>
              <h2 className="font-['Lora',Georgia,serif] text-lg font-bold text-[#0d3d29]">
                1. VerifiedBadge (Levels 1–4 with Statutory Audit Tooltips)
              </h2>
              <p className="text-xs text-[#5a6a60]">
                Hover or click to inspect regulatory authority, licensing form, and NABL/QCI accreditation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <VerifiedBadge level={1} licenseNumber="AYU-DL-2024-1029" />
              <VerifiedBadge level={2} licenseNumber="AYU-GMP-GJ-8841" />
              <VerifiedBadge level={3} labName="NABL AyurTest Labs" batchNumber="BAT-2026-99" />
              <VerifiedBadge level={4} licenseNumber="QCI-AYUSH-PREMIUM-007" />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#edf2eb]">
              <span className="text-xs text-[#5a6a60] font-medium">Sizes:</span>
              <VerifiedBadge level={4} size="sm" />
              <VerifiedBadge level={4} size="default" />
              <VerifiedBadge level={4} size="lg" />
            </div>
          </section>

          {/* 2. Schedule E1 Warning */}
          <section className="bg-white p-6 rounded-[14px] border border-[#e2e9df] shadow-sm space-y-4">
            <div>
              <h2 className="font-['Lora',Georgia,serif] text-lg font-bold text-[#0d3d29]">
                2. Schedule E(1) Statutory Poison Warning Components
              </h2>
              <p className="text-xs text-[#5a6a60]">
                Mandatory disclosure under Rule 161(1)(b) for classical formulations containing purified toxicological herbs.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-[#5a6a60]">Pill Badge (Modal Trigger):</span>
                <ScheduleE1Warning variant="pill" />
              </div>

              <div>
                <span className="text-xs font-semibold text-[#5a6a60] block mb-2">
                  Full Disclosure Banner (Expandable):
                </span>
                <ScheduleE1Warning
                  variant="banner"
                  ingredients={[
                    {
                      name: "Vatsanābha",
                      latinName: "Aconitum chasmanthum",
                      partUsed: "Root tuber",
                      shodhanaProcess: "Swedana in Gomutra & Godugdha",
                    },
                    {
                      name: "Jayapāla",
                      latinName: "Croton tiglium",
                      partUsed: "Seed",
                      shodhanaProcess: "Nishpavitrikrita in Godugdha",
                    },
                  ]}
                />
              </div>
            </div>
          </section>

          {/* 3. Classical Citation Badge */}
          <section className="bg-white p-6 rounded-[14px] border border-[#e2e9df] shadow-sm space-y-4">
            <div>
              <h2 className="font-['Lora',Georgia,serif] text-lg font-bold text-[#0d3d29]">
                3. Classical Citation Badge (Samhita Concordance)
              </h2>
              <p className="text-xs text-[#5a6a60]">
                Displays classical treatise origin with expandable Shloka, IAST romanization, and English indications.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <ClassicalCitationBadge
                citation={{
                  treatise: "Caraka Saṃhitā",
                  sectionOrChapter: "Cikitsāsthāna 1.1",
                  verse: "Verse 24-28",
                  rogadhikara: "Rasāyana Adhyāya",
                  sanskritShloka: "दीर्घमायुः स्मृतिं मेधामारोग्यं तरुणं वपुः। प्रभावर्णस्वरौदार्यं देहेन्द्रियबलं परम्॥",
                  iastTransliteration: "dīrghamāyuḥ smṛtiṃ medhāmārogyaṃ taruṇaṃ vapuḥ | prabhāvarṇasvaraudāryaṃ dehendriyabalaṃ param ||",
                  englishMeaning: "Bestows longevity, memory, intellect, freedom from illness, youthfulness, luster, and superior sensory vitality.",
                }}
              />

              <ClassicalCitationBadge
                citation={{
                  treatise: "Bhaiṣajya Ratnāvalī",
                  sectionOrChapter: "Jvara Cikitsā",
                  verse: "Verse 112",
                  rogadhikara: "Jvara (Pyrexia)",
                  sanskritShloka: "सुदर्शनं चूर्णं ज्वरहृत् परमं स्मृतम्।",
                  englishMeaning: "Formulation of Mahasudarshan Churna indicated for all acute febrile conditions.",
                }}
              />
            </div>
          </section>

          {/* 4. StatusChip: 10 Regulatory Stages & 5 Order Stages */}
          <section className="bg-white p-6 rounded-[14px] border border-[#e2e9df] shadow-sm space-y-4">
            <div>
              <h2 className="font-['Lora',Georgia,serif] text-lg font-bold text-[#0d3d29]">
                4. StatusChip (10 Regulatory Stages &amp; 5 Order Stages)
              </h2>
              <p className="text-xs text-[#5a6a60]">
                All standardized statutory case progression stages and temperature-controlled order tracking states.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#0d3d29] uppercase tracking-wider mb-2">
                10 Regulatory Case Stages:
              </p>
              <div className="flex flex-wrap gap-2">
                {REGULATORY_STAGES.map((st) => (
                  <StatusChip key={st} status={st} />
                ))}
              </div>
            </div>

            <div className="pt-2">
              <p className="text-xs font-semibold text-[#8b5a09] uppercase tracking-wider mb-2">
                Order Lifecycle Stages:
              </p>
              <div className="flex flex-wrap gap-2">
                {ORDER_STAGES.map((st) => (
                  <StatusChip key={st} status={st} />
                ))}
              </div>
            </div>
          </section>
        </TabsContent>

        {/* Tab 2: Base shadcn/ui Primitives */}
        <TabsContent value="primitives" className="space-y-6 mt-6">
          <section className="bg-white p-6 rounded-[14px] border border-[#e2e9df] shadow-sm space-y-6">
            <h2 className="font-['Lora',Georgia,serif] text-lg font-bold text-[#0d3d29]">
              Base Primitives with AyurSetu Botanical Theme
            </h2>

            {/* Buttons */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-[#5a6a60]">Buttons:</span>
              <div className="flex flex-wrap gap-3">
                <Button variant="default">Primary Forest</Button>
                <Button variant="gold">Warm Gold</Button>
                <Button variant="secondary">Sage Secondary</Button>
                <Button variant="outline">Botanical Outline</Button>
                <Button variant="destructive">Deficient Red</Button>
                <Button variant="ghost">Subtle Ghost</Button>
              </div>
            </div>

            {/* Inputs & Checkbox */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#0d3d29]">Apothecary Search Input</label>
                <Input placeholder="Search formulations, herbs, treatises..." />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-[#0d3d29]">Statutory Select Component</label>
                <Select defaultValue="ayush_standard">
                  <SelectTrigger>
                    <SelectValue placeholder="Select license tier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="state_lic">State AYUSH License</SelectItem>
                    <SelectItem value="ayush_standard">AYUSH Standard Mark</SelectItem>
                    <SelectItem value="ayush_premium">AYUSH Premium Mark (QCI)</SelectItem>
                    <SelectItem value="gmp_t">Schedule T GMP Certified</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Checkbox */}
            <div className="flex items-center space-x-2 pt-2">
              <Checkbox id="terms" defaultChecked />
              <label
                htmlFor="terms"
                className="text-xs font-medium leading-none text-[#0f2a1e] peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                I confirm this batch adheres to Ayurvedic Pharmacopoeia of India (API) standards
              </label>
            </div>

            {/* Dialog, Sheet, DropdownMenu & Tooltip */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#edf2eb]">
              {/* Dialog */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">Open Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Vaidya Consultation Consultation Agreement</DialogTitle>
                    <DialogDescription>
                      Clinical diagnosis according to Ashtavidha Pariksha (Nadi, Mutra, Mala, Jihva, Shabda, Sparsha, Druk, Akruti).
                    </DialogDescription>
                  </DialogHeader>
                  <p className="text-xs text-[#5a6a60]">
                    All clinical notes are stored under Indian Digital Personal Data Protection Act (DPDPA) compliance.
                  </p>
                </DialogContent>
              </Dialog>

              {/* Sheet */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="secondary" size="sm">Open Sheet Drawer</Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <SheetHeader>
                    <SheetTitle>Regulatory Scrutiny Checklist</SheetTitle>
                    <SheetDescription>
                      Real-time checklist verification for Form 25-D AYUSH application.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="py-4 space-y-3 text-xs text-[#0f2a1e]">
                    <p className="font-semibold text-[#0d3d29]">Requirements Verified:</p>
                    <ul className="space-y-1.5 list-disc pl-4 text-[#5a6a60]">
                      <li>Schedule T GMP compliance audit</li>
                      <li>Batch stability testing report</li>
                      <li>Heavy metal &amp; pesticide limit test</li>
                      <li>Prescribed Schedule E1 warning disclosure</li>
                    </ul>
                  </div>
                </SheetContent>
              </Sheet>

              {/* DropdownMenu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="gold" size="sm">Apothecary Actions ▾</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Batch Actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Generate COA Ledger</DropdownMenuItem>
                  <DropdownMenuItem>Verify NABL Digital Hash</DropdownMenuItem>
                  <DropdownMenuItem>Export QR Code Label</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Tooltip */}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="sm">Hover for Tooltip</Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    Statutory Rule 161 Ayurvedic Labeling Compliant
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default ComponentShowcase;

