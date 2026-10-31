import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@ayursetu/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[7px] text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#297148] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-[#0c3b27] to-[#1d663e] text-white shadow-sm hover:brightness-110 hover:-translate-y-0.5",
        primary:
          "bg-gradient-to-r from-[#0c3b27] to-[#1d663e] text-white shadow-sm hover:brightness-110 hover:-translate-y-0.5",
        gold:
          "bg-gradient-to-r from-[#7d4f06] to-[#a8721a] text-white shadow-sm hover:brightness-110 hover:-translate-y-0.5",
        destructive:
          "bg-[#a33a2b] text-white shadow-sm hover:bg-[#8f3123] hover:-translate-y-0.5",
        outline:
          "border border-[#c9d6c6] bg-white shadow-sm hover:border-[#0d3d29] text-[#0d3d29]",
        secondary:
          "bg-[#dae8c3] text-[#183d24] shadow-sm hover:bg-[#cde0b4]",
        ghost:
          "hover:bg-[#eff5e9] text-[#0d3d29]",
        link:
          "text-[#145537] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6 text-[15px]",
        sm: "h-[38px] px-4 text-sm rounded-[6px]",
        lg: "h-14 px-8 text-base rounded-[8px]",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
