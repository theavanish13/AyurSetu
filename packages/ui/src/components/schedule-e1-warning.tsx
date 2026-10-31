import * as React from "react";
import { AlertTriangle, ShieldAlert, FileText, ChevronDown, ChevronUp, Lock } from "lucide-react";
import { cn } from "@ayursetu/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./dialog";

export interface ScheduleE1Ingredient {
  name: string;
  latinName?: string;
  partUsed?: string;
  shodhanaProcess?: string;
  potencyLimit?: string;
}

export interface ScheduleE1WarningProps extends React.HTMLAttributes<HTMLDivElement> {
  ingredients?: ScheduleE1Ingredient[];
  variant?: "pill" | "banner" | "dialogTrigger";
  requiresPrescription?: boolean;
  maxDailyDose?: string;
  contraindications?: string[];
}

export const ScheduleE1Warning = React.forwardRef<HTMLDivElement, ScheduleE1WarningProps>(
  (
    {
      ingredients = [
        {
          name: "Vatsanābha",
          latinName: "Aconitum chasmanthum",
          partUsed: "Purified Tuber",
          shodhanaProcess: "7-day Gomutra Swedana & Godugdha Svedana",
        },
      ],
      variant = "pill",
      requiresPrescription = true,
      maxDailyDose = "125 mg / day under Vaidya supervision",
      contraindications = [
        "Contraindicated in pregnancy and lactation",
        "Contraindicated in acute cardiac disorders",
        "Not for self-medication or OTC dispensing",
      ],
      className,
      ...props
    },
    ref,
  ) => {
    const [isExpanded, setIsExpanded] = React.useState(false);

    // 1. Compact Pill Variant (for product cards, list items, comparison tables)
    if (variant === "pill") {
      return (
        <Dialog>
          <DialogTrigger asChild>
            <div
              role="button"
              tabIndex={0}
              ref={ref}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border border-[#f87171] bg-[#fef2f2] px-2.5 py-0.5 text-xs font-bold text-[#7f1d1d] hover:bg-[#fee2e2] transition-colors cursor-pointer shadow-xs focus:outline-none focus:ring-2 focus:ring-[#b91c1c]",
                className,
              )}
              {...props}
            >
              <AlertTriangle className="h-3.5 w-3.5 text-[#b91c1c] stroke-[2.5]" />
              <span className="tracking-wide uppercase font-mono text-[10.5px]">
                Schedule E1
              </span>
              <span className="text-[11px] font-medium hidden sm:inline text-[#991b1b]">
                • Prescription Only
              </span>
            </div>
          </DialogTrigger>

          <DialogContent className="max-w-md bg-white border-[#f87171]">
            <DialogHeader>
              <div className="flex items-center gap-2.5 text-[#991b1b] mb-1">
                <ShieldAlert className="h-6 w-6 text-[#b91c1c]" />
                <DialogTitle className="text-lg text-[#7f1d1d]">
                  Statutory Schedule E(1) Disclosure
                </DialogTitle>
              </div>
              <DialogDescription className="text-xs text-[#5a6a60]">
                Drugs & Cosmetics Rules 1945 – Rule 161(1)(b) Mandatory Poison Check
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-3.5 text-xs">
              <div className="p-3 bg-[#fef2f2] border border-[#fca5a5] rounded-[8px] text-[#7f1d1d] leading-relaxed">
                <p className="font-bold uppercase tracking-wider text-[11px] mb-1 flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4" />
                  Statutory Caution Notice:
                </p>
                <p>
                  &quot;CAUTION: To be taken under medical supervision only.&quot; This formulation
                  contains regulated classical ingredients classified under Schedule E(1).
                </p>
              </div>

              <div>
                <p className="font-semibold text-[#0d3d29] mb-1.5">
                  Regulated Botanical / Mineral Ingredients:
                </p>
                <div className="space-y-2">
                  {ingredients.map((ing, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-[6px] border border-[#e2e9df] bg-[#faf6ef] text-[#0f2a1e]"
                    >
                      <div className="flex justify-between items-baseline">
                        <span className="font-['Lora',Georgia,serif] font-bold text-sm text-[#0d3d29]">
                          {ing.name}
                        </span>
                        {ing.latinName && (
                          <span className="text-[11px] italic text-[#5a6a60]">
                            {ing.latinName}
                          </span>
                        )}
                      </div>
                      {ing.shodhanaProcess && (
                        <p className="mt-1 text-[11px] text-[#297148] font-medium">
                          ✓ Śodhana Verified: {ing.shodhanaProcess}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {requiresPrescription && (
                <div className="flex items-center gap-2 p-2 rounded-[6px] bg-[#eff5e9] border border-[#c8e6c9] text-[#14532d]">
                  <Lock className="h-4 w-4 text-[#2f7d3e]" />
                  <span className="font-semibold">
                    Valid Registered Vaidya / BAMS Prescription Required for Dispensing
                  </span>
                </div>
              )}

              <div>
                <p className="font-semibold text-[#7f1d1d] mb-1">Contraindications:</p>
                <ul className="list-disc pl-4 space-y-0.5 text-[#5a6a60]">
                  {contraindications.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      );
    }

    // 2. Full Regulatory Banner / Warning Panel Variant (for product detail page and checkout)
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[10px] border border-[#f87171] bg-[#fef2f2] p-4 text-[#7f1d1d] transition-all shadow-xs",
          className,
        )}
        {...props}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-[#b91c1c] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm tracking-tight text-[#7f1d1d] uppercase flex items-center gap-2">
                <span>Schedule E(1) Statutory Warning</span>
                <span className="text-[10px] bg-[#7f1d1d] text-white px-2 py-0.5 rounded-full font-mono">
                  AYUSH Norm
                </span>
              </h4>
              <p className="text-xs text-[#991b1b] mt-1 leading-relaxed">
                <strong>CAUTION:</strong> To be taken under medical supervision. This classical
                preparation contains Schedule E(1) botanical ingredients undergoing statutory
                Śodhana (purification).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1 text-xs font-semibold text-[#7f1d1d] hover:text-[#5c1d1d] shrink-0 p-1 rounded-sm focus:outline-none"
          >
            <span>{isExpanded ? "Hide Details" : "Details"}</span>
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-[#fca5a5] space-y-2.5 text-xs text-[#0f2a1e] animate-in fade-in-50 duration-200">
            <div>
              <p className="font-semibold text-[#7f1d1d] mb-1">
                Regulated Ingredients Present:
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {ingredients.map((ing, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-[6px] bg-white border border-[#fecaca]"
                  >
                    <p className="font-['Lora',Georgia,serif] font-bold text-sm text-[#0d3d29]">
                      {ing.name}{" "}
                      {ing.latinName && (
                        <span className="text-[11px] font-normal italic text-[#5a6a60]">
                          ({ing.latinName})
                        </span>
                      )}
                    </p>
                    {ing.shodhanaProcess && (
                      <p className="text-[11px] text-[#297148] mt-0.5">
                        Śodhana: {ing.shodhanaProcess}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-[#5a6a60]">
              <span>
                <strong>Max Dosage:</strong> {maxDailyDose}
              </span>
              <span className="flex items-center gap-1 text-[#14532d] font-semibold">
                <FileText className="h-3.5 w-3.5" />
                Prescription Upload Required At Checkout
              </span>
            </div>
          </div>
        )}
      </div>
    );
  },
);
ScheduleE1Warning.displayName = "ScheduleE1Warning";
