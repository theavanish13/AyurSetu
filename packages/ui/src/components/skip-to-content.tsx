import * as React from "react";
import { cn } from "@ayursetu/utils";

export interface SkipToContentProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  targetId?: string;
  label?: string;
}

/**
 * Accessible keyboard navigation skip link.
 * Remains visually hidden until focused via Tab, allowing screen reader and keyboard users
 * to bypass navigation headers and jump directly to primary content.
 */
export const SkipToContent = React.forwardRef<HTMLAnchorElement, SkipToContentProps>(
  (
    {
      className,
      targetId = "main-content",
      label = "Skip to main content",
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <a
        ref={ref}
        href={`#${targetId}`}
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          padding: 0,
          margin: -1,
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          whiteSpace: "nowrap",
          border: 0,
        }}
        className={cn(
          "sr-only transition-all duration-200",
          "focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999]",
          "focus:inline-flex focus:items-center focus:gap-2 focus:px-4 focus:py-2.5",
          "focus:rounded-[7px] focus:bg-[#0d3d29] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg",
          "focus:outline-none focus:ring-2 focus:ring-[#8b5a09] focus:ring-offset-2 focus:ring-offset-white",
          className,
        )}
        {...props}
      >
        {children || label}
      </a>
    );
  },
);

SkipToContent.displayName = "SkipToContent";

