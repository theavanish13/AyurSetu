import * as React from "react";
import {
  FileEdit,
  Send,
  Search,
  Calendar,
  ClipboardCheck,
  AlertCircle,
  RotateCcw,
  ThumbsUp,
  CheckCircle2,
  XCircle,
  CreditCard,
  PackageCheck,
  Box,
  Truck,
  CheckCheck,
  Ban,
} from "lucide-react";
import { cn } from "@ayursetu/utils";

// 10 Regulatory Case Stages
export type RegulatoryCaseStage =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "INSPECTION_SCHEDULED"
  | "INSPECTION_COMPLETED"
  | "QUERY_RAISED"
  | "RESPONSE_SUBMITTED"
  | "RECOMMENDED"
  | "APPROVED"
  | "REJECTED";

// 5+ Order Stages
export type OrderStage =
  | "PENDING_PAYMENT"
  | "CONFIRMED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type StatusChipType = RegulatoryCaseStage | OrderStage | string;

export interface StatusChipProps extends React.HTMLAttributes<HTMLDivElement> {
  status: StatusChipType;
  label?: string;
  size?: "sm" | "default" | "lg";
  showIcon?: boolean;
}

interface StatusMeta {
  label: string;
  classes: string;
  icon: React.ElementType;
}

const STATUS_REGISTRY: Record<string, StatusMeta> = {
  // Regulatory Stages (10)
  DRAFT: {
    label: "Draft",
    classes: "bg-[#eef0ee] text-[#4d5a52] border-[#d6ddd4]",
    icon: FileEdit,
  },
  SUBMITTED: {
    label: "Submitted",
    classes: "bg-[#e6eefa] text-[#1f55a3] border-[#bcd0ed]",
    icon: Send,
  },
  UNDER_REVIEW: {
    label: "Under Review",
    classes: "bg-[#fff2d9] text-[#a86b00] border-[#f0dfae]",
    icon: Search,
  },
  INSPECTION_SCHEDULED: {
    label: "Inspection Scheduled",
    classes: "bg-[#f3e8ff] text-[#6b21a8] border-[#d8b4fe]",
    icon: Calendar,
  },
  INSPECTION_COMPLETED: {
    label: "Inspection Completed",
    classes: "bg-[#e0f2fe] text-[#0369a1] border-[#bae6fd]",
    icon: ClipboardCheck,
  },
  QUERY_RAISED: {
    label: "Deficiency Notice",
    classes: "bg-[#fff2d9] text-[#b45309] border-[#fde68a]",
    icon: AlertCircle,
  },
  RESPONSE_SUBMITTED: {
    label: "Response Under Review",
    classes: "bg-[#e0e7ff] text-[#3730a3] border-[#c7d2fe]",
    icon: RotateCcw,
  },
  RECOMMENDED: {
    label: "Recommended",
    classes: "bg-[#dcfce7] text-[#166534] border-[#86efac]",
    icon: ThumbsUp,
  },
  APPROVED: {
    label: "Approved & Certified",
    classes: "bg-[#eff5e9] text-[#14532d] border-[#c8e6c9]",
    icon: CheckCircle2,
  },
  REJECTED: {
    label: "Application Rejected",
    classes: "bg-[#fbe8e4] text-[#7f1d1d] border-[#f5c6cb]",
    icon: XCircle,
  },

  // Order Stages (5 + Cancelled)
  PENDING_PAYMENT: {
    label: "Pending Payment",
    classes: "bg-[#fff2d9] text-[#78350f] border-[#f0dfae]",
    icon: CreditCard,
  },
  CONFIRMED: {
    label: "Order Confirmed",
    classes: "bg-[#e6eefa] text-[#1e3a8a] border-[#bcd0ed]",
    icon: PackageCheck,
  },
  PROCESSING: {
    label: "Compounding & Packing",
    classes: "bg-[#e8f5ec] text-[#0d3d29] border-[#c5d9a5]",
    icon: Box,
  },
  SHIPPED: {
    label: "Dispatched",
    classes: "bg-[#ede9fe] text-[#5b21b6] border-[#ddd6fe]",
    icon: Truck,
  },
  DELIVERED: {
    label: "Delivered",
    classes: "bg-[#eff5e9] text-[#14532d] border-[#c8e6c9]",
    icon: CheckCheck,
  },
  CANCELLED: {
    label: "Cancelled",
    classes: "bg-[#fbe8e4] text-[#7f1d1d] border-[#f5c6cb]",
    icon: Ban,
  },
};

export const StatusChip = React.forwardRef<HTMLDivElement, StatusChipProps>(
  (
    {
      status,
      label,
      size = "default",
      showIcon = true,
      className,
      ...props
    },
    ref,
  ) => {
    const normalizedKey = String(status).toUpperCase();
    const meta = STATUS_REGISTRY[normalizedKey] || {
      label: label || status,
      classes: "bg-[#eff5e9] text-[#145537] border-[#d6ddd4]",
      icon: CheckCircle2,
    };

    const Icon = meta.icon;
    const displayLabel = label || meta.label;

    const sizeClasses = {
      sm: "h-5 px-2 text-[11px] gap-1",
      default: "h-6 px-2.5 text-xs gap-1.5",
      lg: "h-7 px-3 text-sm gap-2",
    }[size];

    const iconSizeClasses = {
      sm: "h-3 w-3",
      default: "h-3.5 w-3.5",
      lg: "h-4 w-4",
    }[size];

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-full border font-semibold select-none shadow-xs transition-colors whitespace-nowrap",
          meta.classes,
          sizeClasses,
          className,
        )}
        {...props}
      >
        {showIcon && <Icon className={cn(iconSizeClasses, "shrink-0 stroke-[2.2]")} />}
        <span>{displayLabel}</span>
      </div>
    );
  },
);
StatusChip.displayName = "StatusChip";

