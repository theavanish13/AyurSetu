import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@ayursetu/utils";

export const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[#0d3d29] text-white shadow-sm hover:bg-[#145537]",
        secondary:
          "border-[#c5d9a5] bg-[#dae8c3] text-[#183d24] hover:bg-[#cde0b4]",
        verified:
          "border-[#c8e6c9] bg-[#eff5e9] text-[#14532d] hover:bg-[#e2edd8]",
        pending:
          "border-[#f0dfae] bg-[#fff2d9] text-[#78350f] hover:bg-[#fae7c3]",
        deficient:
          "border-[#f5c6cb] bg-[#fbe8e4] text-[#7f1d1d] hover:bg-[#f8d7d0]",
        destructive:
          "border-[#f5c6cb] bg-[#fbe8e4] text-[#7f1d1d] hover:bg-[#f8d7d0]",
        info:
          "border-[#bcd0ed] bg-[#e6eefa] text-[#1e3a8a] hover:bg-[#d8e5f7]",
        gold:
          "border-[#d4b882] bg-[#f6ecd9] text-[#8b5a09] hover:bg-[#eee2c9]",
        scheduleE1:
          "border-[#991b1b] bg-[#7f1d1d] text-white font-bold tracking-wider uppercase shadow-sm",
        outline:
          "border-[#e2e9df] text-[#0f2a1e] bg-white",
        warning:
          "border-[#f0dfae] bg-[#fff2d9] text-[#78350f]",
      },
      size: {
        default: "px-2.5 py-0.5 text-xs",
        sm: "px-2 py-0.5 text-[11px]",
        lg: "px-3.5 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}
