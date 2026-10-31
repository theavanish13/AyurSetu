import * as React from "react";
import { TrendingUp, TrendingDown, Clock, AlertTriangle } from "lucide-react";
import { cn } from "@ayursetu/utils";

export interface SlaTimerConfig {
  remainingHours: number;
  targetHours: number;
  label?: string;
}

export interface TrendConfig {
  value: number | string;
  label?: string;
  direction?: "up" | "down" | "neutral";
}

export interface StatCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ElementType;
  trend?: TrendConfig;
  slaTimer?: SlaTimerConfig;
  variant?: "default" | "forest" | "gold" | "sage" | "verified" | "warning";
  isLoading?: boolean;
}

export const StatCard = React.forwardRef<HTMLDivElement, StatCardProps>(
  (
    {
      title,
      value,
      subtitle,
      icon: Icon,
      trend,
      slaTimer,
      variant = "default",
      isLoading = false,
      className,
      ...props
    },
    ref,
  ) => {
    // SLA status determination
    const isSlaCritical = slaTimer && slaTimer.remainingHours <= 6;
    const isSlaWarning = slaTimer && slaTimer.remainingHours > 6 && slaTimer.remainingHours <= 24;

    const iconVariantClasses = {
      default: "bg-[#eff5e9] text-[#0d3d29] border-[#d8e5cf]",
      forest: "bg-[#0d3d29] text-white border-[#145537]",
      gold: "bg-[#f6ecd9] text-[#8b5a09] border-[#d4b882]",
      sage: "bg-[#dae8c3] text-[#183d24] border-[#c5d9a5]",
      verified: "bg-[#e8f5ec] text-[#2f7d3e] border-[#bbf7d0]",
      warning: "bg-[#fff2d9] text-[#a86b00] border-[#fde68a]",
    }[variant];

    if (isLoading) {
      return (
        <div
          ref={ref}
          className={cn(
            "rounded-[14px] border border-[#e2e9df] bg-white p-5 shadow-xs animate-pulse space-y-3",
            className,
          )}
          {...props}
        >
          <div className="flex items-center justify-between">
            <div className="h-4 bg-[#eff5e9] rounded-[4px] w-1/3" />
            <div className="h-9 w-9 bg-[#eff5e9] rounded-[10px]" />
          </div>
          <div className="h-7 bg-[#eff5e9] rounded-[4px] w-2/3" />
          <div className="h-3 bg-[#eff5e9] rounded-[4px] w-1/2" />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[14px] border border-[#e2e9df] bg-white p-5 shadow-[0_1px_2px_rgba(13,61,41,0.05),0_8px_24px_-12px_rgba(13,61,41,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-4px_rgba(13,61,41,0.12)] flex flex-col justify-between gap-3",
          className,
        )}
        {...props}
      >
        {/* Header Row: Title & Icon */}
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#5a6a60] line-clamp-1">
            {title}
          </p>
          {Icon && (
            <div
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border shadow-xs transition-colors",
                iconVariantClasses,
              )}
            >
              <Icon className="h-4 w-4 stroke-[2]" />
            </div>
          )}
        </div>

        {/* Value Display */}
        <div className="space-y-1">
          <h3 className="font-['Lora',Georgia,serif] text-2xl font-bold tracking-tight text-[#0d3d29] tabular-nums">
            {value}
          </h3>
          {subtitle && (
            <p className="text-xs text-[#5a6a60] line-clamp-1">{subtitle}</p>
          )}
        </div>

        {/* SLA Timer Indicator (if present) */}
        {slaTimer && (
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-xs font-semibold border",
              isSlaCritical && "bg-[#fef2f2] text-[#7f1d1d] border-[#f87171]",
              isSlaWarning && "bg-[#fff2d9] text-[#78350f] border-[#f0dfae]",
              !isSlaCritical && !isSlaWarning && "bg-[#eff5e9] text-[#14532d] border-[#c8e6c9]",
            )}
          >
            {isSlaCritical ? (
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#b91c1c]" />
            ) : (
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#297148]" />
            )}
            <span className="truncate">
              {slaTimer.label || "SLA Deadline"}: {slaTimer.remainingHours}h remaining of {slaTimer.targetHours}h
            </span>
          </div>
        )}

        {/* Trend Indicator (if present) */}
        {trend && !slaTimer && (
          <div className="flex items-center gap-1.5 text-xs">
            {trend.direction === "up" && (
              <span className="flex items-center font-semibold text-[#2f7d3e]">
                <TrendingUp className="h-3.5 w-3.5 mr-0.5" />
                {trend.value}
              </span>
            )}
            {trend.direction === "down" && (
              <span className="flex items-center font-semibold text-[#a33a2b]">
                <TrendingDown className="h-3.5 w-3.5 mr-0.5" />
                {trend.value}
              </span>
            )}
            {(!trend.direction || trend.direction === "neutral") && (
              <span className="font-semibold text-[#5a6a60]">{trend.value}</span>
            )}
            {trend.label && (
              <span className="text-[#5a6a60] text-[11px] truncate">
                {trend.label}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);
StatCard.displayName = "StatCard";

