import * as React from "react";
import { CheckCircle2, ShieldCheck, FlaskConical, Award, ExternalLink } from "lucide-react";
import { cn } from "@ayursetu/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./tooltip";

export type VerificationLevel = 1 | 2 | 3 | 4 | "L1" | "L2" | "L3" | "L4" | "BASIC" | "GMP" | "LAB_TESTED" | "PREMIUM";

export interface VerifiedBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  level: VerificationLevel;
  licenseNumber?: string;
  labName?: string;
  batchNumber?: string;
  certificationDate?: string;
  showTooltip?: boolean;
  size?: "sm" | "default" | "lg";
}

interface TierConfig {
  code: string;
  name: string;
  subtitle: string;
  regulatoryStandard: string;
  icon: React.ElementType;
  classes: string;
  iconColor: string;
}

const TIER_CONFIGS: Record<number, TierConfig> = {
  1: {
    code: "L1",
    name: "AYUSH Registered",
    subtitle: "State Licensing Authority Verified",
    regulatoryStandard: "Drugs & Cosmetics Act 1940 (Form 25-D)",
    icon: CheckCircle2,
    classes: "border-[#c8e6c9] bg-[#eff5e9] text-[#14532d] hover:bg-[#e2edd8]",
    iconColor: "text-[#2f7d3e]",
  },
  2: {
    code: "L2",
    name: "GMP Certified",
    subtitle: "Schedule T Good Manufacturing Practices",
    regulatoryStandard: "Schedule T (Drugs & Cosmetics Rules 1945)",
    icon: ShieldCheck,
    classes: "border-[#bbf7d0] bg-[#e8f5ec] text-[#0d3d29] hover:bg-[#d8eedf]",
    iconColor: "text-[#1d663e]",
  },
  3: {
    code: "L3",
    name: "Lab Tested COA",
    subtitle: "NABL Batch Certificate of Analysis",
    regulatoryStandard: "Ayurvedic Pharmacopoeia of India (API/AFI)",
    icon: FlaskConical,
    classes: "border-[#bcd0ed] bg-[#e6eefa] text-[#1e3a8a] hover:bg-[#d8e5f7]",
    iconColor: "text-[#1f55a3]",
  },
  4: {
    code: "L4",
    name: "AYUSH Premium",
    subtitle: "Quality Council of India (QCI) Accredited",
    regulatoryStandard: "AYUSH Premium Mark / Voluntary Certification Scheme",
    icon: Award,
    classes: "border-[#d4b882] bg-[#f6ecd9] text-[#8b5a09] hover:bg-[#eee2c9]",
    iconColor: "text-[#8b5a09]",
  },
};

function normalizeLevel(level: VerificationLevel): 1 | 2 | 3 | 4 {
  if (typeof level === "number" && level >= 1 && level <= 4) {
    return level as 1 | 2 | 3 | 4;
  }
  const str = String(level).toUpperCase();
  if (str === "L1" || str === "BASIC") return 1;
  if (str === "L2" || str === "GMP") return 2;
  if (str === "L3" || str === "LAB_TESTED") return 3;
  if (str === "L4" || str === "PREMIUM") return 4;
  return 1;
}

export const VerifiedBadge = React.forwardRef<HTMLDivElement, VerifiedBadgeProps>(
  (
    {
      level,
      licenseNumber = "AYU-DL-2024-9841",
      labName = "NABL Accredited AyurAnalytical Labs",
      batchNumber,
      certificationDate,
      showTooltip = true,
      size = "default",
      className,
      ...props
    },
    ref,
  ) => {
    const tierNum = normalizeLevel(level);
    const tier = TIER_CONFIGS[tierNum];
    const Icon = tier.icon;

    const sizeClasses = {
      sm: "h-6 px-2 text-[11px] gap-1",
      default: "h-7 px-2.5 text-xs gap-1.5",
      lg: "h-8 px-3.5 text-sm gap-2",
    }[size];

    const iconSizeClasses = {
      sm: "h-3 w-3",
      default: "h-3.5 w-3.5",
      lg: "h-4 w-4",
    }[size];

    const badgeContent = (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full border font-semibold transition-colors cursor-default select-none shadow-xs",
          tier.classes,
          sizeClasses,
          className,
        )}
        {...props}
      >
        <Icon className={cn(iconSizeClasses, tier.iconColor, "shrink-0 stroke-[2.2]")} />
        <span>{tier.name}</span>
        <span className="font-mono text-[10px] opacity-75 font-bold uppercase tracking-tight">
          • {tier.code}
        </span>
      </div>
    );

    if (!showTooltip) {
      return badgeContent;
    }

    return (
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild>{badgeContent}</TooltipTrigger>
          <TooltipContent
            side="top"
            align="center"
            className="w-72 p-3 bg-[#0d3d29] border-[#184b34] text-white shadow-xl rounded-[10px]"
          >
            <div className="flex items-center gap-2 border-b border-white/15 pb-2 mb-2">
              <Icon className={cn("h-4 w-4 shrink-0 text-[#dae8c3]")} />
              <div className="min-w-0">
                <p className="font-semibold text-xs text-white truncate">
                  {tier.name} ({tier.code})
                </p>
                <p className="text-[10px] text-[#dae8c3] truncate">
                  {tier.subtitle}
                </p>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px] leading-tight">
              <div className="flex justify-between text-white/80">
                <span className="text-[#dae8c3]/80">Standard:</span>
                <span className="font-medium text-right max-w-[170px] truncate">
                  {tier.regulatoryStandard}
                </span>
              </div>
              <div className="flex justify-between text-white/80">
                <span className="text-[#dae8c3]/80">License:</span>
                <span className="font-mono font-medium">{licenseNumber}</span>
              </div>
              {tierNum >= 3 && (
                <div className="flex justify-between text-white/80">
                  <span className="text-[#dae8c3]/80">Testing Lab:</span>
                  <span className="font-medium truncate max-w-[150px]">{labName}</span>
                </div>
              )}
              {batchNumber && (
                <div className="flex justify-between text-white/80">
                  <span className="text-[#dae8c3]/80">Batch:</span>
                  <span className="font-mono font-medium">{batchNumber}</span>
                </div>
              )}
              {certificationDate && (
                <div className="flex justify-between text-white/80">
                  <span className="text-[#dae8c3]/80">Verified On:</span>
                  <span>{certificationDate}</span>
                </div>
              )}
            </div>

            <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-[#dae8c3]">
              <span>AYUSH Statutory Audit Ledger</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </div>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  },
);
VerifiedBadge.displayName = "VerifiedBadge";

