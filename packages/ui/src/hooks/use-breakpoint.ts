"use client";

import * as React from "react";

/**
 * AyurSetu Standard Responsive Breakpoints (px)
 * Calibrated against standard devices:
 * - xs: 375px (Compact mobile portrait, iPhone SE/Mini)
 * - sm: 640px (Mobile landscape / large smartphones)
 * - md: 768px (Tablet portrait, iPad Mini)
 * - lg: 1024px (Tablet landscape / compact laptops)
 * - xl: 1280px (Standard AyurSetu 1240px container desktop)
 * - 2xl: 1536px (Large widescreen monitors)
 */
export const BREAKPOINTS = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type BreakpointKey = keyof typeof BREAKPOINTS;

/**
 * Evaluates whether a given viewport width matches or exceeds a breakpoint
 */
export function isBreakpointActive(width: number, breakpoint: BreakpointKey): boolean {
  return width >= BREAKPOINTS[breakpoint];
}

/**
 * Returns the current active breakpoint key for a given width in pixels
 */
export function getActiveBreakpoint(width: number): BreakpointKey {
  if (width >= BREAKPOINTS["2xl"]) return "2xl";
  if (width >= BREAKPOINTS.xl) return "xl";
  if (width >= BREAKPOINTS.lg) return "lg";
  if (width >= BREAKPOINTS.md) return "md";
  if (width >= BREAKPOINTS.sm) return "sm";
  return "xs";
}

/**
 * Hook to evaluate a CSS media query string safely in Next.js (SSR-safe)
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mediaQueryList = window.matchMedia(query);
    setMatches(mediaQueryList.matches);

    const listener = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    if (mediaQueryList.addEventListener) {
      mediaQueryList.addEventListener("change", listener);
      return () => mediaQueryList.removeEventListener("change", listener);
    } else {
      // Fallback for older browsers
      mediaQueryList.addListener(listener);
      return () => mediaQueryList.removeListener(listener);
    }
  }, [query]);

  return matches;
}

export interface BreakpointState {
  width: number;
  breakpoint: BreakpointKey;
  isMobile: boolean;       // < 768px (xs, sm)
  isTablet: boolean;       // >= 768px && < 1024px (md)
  isDesktop: boolean;      // >= 1024px (lg, xl, 2xl)
  isWidescreen: boolean;   // >= 1280px (xl, 2xl)
  isAtLeast: (bp: BreakpointKey) => boolean;
}

/**
 * Hook tracking active viewport breakpoints and common layout modes
 */
export function useBreakpoint(): BreakpointState {
  const [width, setWidth] = React.useState<number>(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth;
    }
    return BREAKPOINTS.xl; // Default to desktop during SSR
  });

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize, { passive: true });
    handleResize(); // Initial measurement

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const breakpoint = getActiveBreakpoint(width);
  const isMobile = width < BREAKPOINTS.md;
  const isTablet = width >= BREAKPOINTS.md && width < BREAKPOINTS.lg;
  const isDesktop = width >= BREAKPOINTS.lg;
  const isWidescreen = width >= BREAKPOINTS.xl;

  const isAtLeast = React.useCallback(
    (bp: BreakpointKey) => isBreakpointActive(width, bp),
    [width],
  );

  return {
    width,
    breakpoint,
    isMobile,
    isTablet,
    isDesktop,
    isWidescreen,
    isAtLeast,
  };
}

