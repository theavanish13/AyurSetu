/**
 * AyurSetu Design System - Tailwind CSS 4 Design Tokens & Authentic Ayurvedic Theme
 * Standardized in accordance with statutory AYUSH regulatory norms and the AyurSetu design prototype.
 * 
 * Subtasks:
 * - AYU-FE-003-01: Primary brand colors (Forest, Leaf, Sage, Warm Gold)
 * - AYU-FE-003-02: Semantic status colors (Verified, Pending, Deficient, Info)
 * - AYU-FE-003-03: Typography scales & Sanskrit classical font pairings
 * - AYU-FE-003-04: Custom elevation shadows, card radiuses, and badge pills
 * - AYU-FE-003-05: WCAG 2.1 AA luminance & contrast ratio validation utilities
 */

export interface ColorToken {
  DEFAULT: string;
  dark?: string;
  hover?: string;
  foreground?: string;
  subtle?: string;
  border?: string;
  [key: string]: string | undefined;
}

/**
 * 1. Primary Brand Colors (AYU-FE-003-01)
 * Derived from authentic botanical sources: Deep Forest, Medicinal Herb Leaf, Pale Herbal Sage, and Warm Brass/Gold.
 */
export const brandColors = {
  forest: {
    DEFAULT: "#0d3d29",       // Deep heritage forest green
    dark: "#0c3b27",          // Dark forest gradient anchor
    forest2: "#145537",       // Forest-2 rich secondary
    hover: "#145537",         // Interactive hover state
    foreground: "#ffffff",    // Contrast text on forest
    subtle: "#eef5e7",        // Forest subtle tint
    border: "#184b34",
  },
  leaf: {
    DEFAULT: "#297148",       // Vibrant medicinal herb leaf green
    light: "#3a8a5b",         // Lighter tint for accents
    dark: "#1e5334",          // Darkened leaf
    hover: "#22603d",
    foreground: "#ffffff",
    subtle: "#e8f5ec",
    border: "#3a8a5b",
  },
  sage: {
    DEFAULT: "#dae8c3",       // Pale herbal sage
    light: "#eef5e7",         // Sage highlight / background
    dark: "#bed29e",          // Deeper sage border
    foreground: "#183d24",    // Sage text ink
    subtle: "#f4f8ed",
    border: "#c5d9a5",
  },
  gold: {
    DEFAULT: "#8b5a09",       // Classical warm brass / Ayurvedic gold
    gold2: "#b27a1d",         // Rich gold accent
    dark: "#704806",          // High-contrast gold for text
    amber: "#d99a1e",         // Vibrant rating & cart badge amber
    sand: "#f6ecd9",          // Warm herbal sand ground
    hover: "#7d4f06",
    foreground: "#ffffff",
    border: "#d4b882",
  },
} as const;

/**
 * Neutral Grounds & Apothecary Parchment Colors
 */
export const neutralColors = {
  cream: "#faf6ef",           // Unbleached herbal parchment
  mist: "#eff5e9",            // Soft morning mist green-tinted ground
  paper: "#ffffff",           // Pure white
  line: "#e2e9df",            // Subtle botanical dividing lines
  lineSubtle: "#edf2eb",      // Micro hairline borders
  ink: "#0f2a1e",             // Deepest herbal charcoal ink
  mute: "#5a6a60",            // Legible secondary muted text
  inkDark: "#eaf2ec",         // Dark mode primary ink
  muteDark: "#9cb5a5",        // Dark mode muted text
  surfaceDark: "#0a1a12",     // Dark mode canvas
  cardDark: "#11251c",        // Dark mode elevated surface
  borderDark: "#1e3e30",      // Dark mode borders
} as const;

/**
 * 2. Semantic Status Colors (AYU-FE-003-02)
 * Regulatory compliance status indicators for AYUSH verifications, laboratory COAs, and licensing.
 */
export const semanticStatusColors = {
  verified: {
    DEFAULT: "#2f7d3e",       // Prototype verified green
    tailwind: "#15803d",      // Tailwind green-700
    dark: "#4ade80",          // Dark mode high contrast
    background: "#eff5e9",    // Light mist ground
    backgroundDark: "#0f291e",
    border: "#c8e6c9",
    borderDark: "#166534",
    text: "#14532d",          // High contrast deep green text
    textDark: "#86efac",
  },
  pending: {
    DEFAULT: "#a86b00",       // Prototype warning / pending amber
    tailwind: "#b45309",      // Tailwind amber-700
    dark: "#fcd34d",          // Dark mode warning text
    background: "#fff2d9",    // Warm amber ground
    backgroundDark: "#2b200b",
    border: "#f0dfae",
    borderDark: "#854d0e",
    text: "#78350f",          // High contrast deep amber text
    textDark: "#fde68a",
  },
  deficient: {
    DEFAULT: "#a33a2b",       // Prototype deficient / non-compliant red
    tailwind: "#b91c1c",      // Tailwind red-700
    dark: "#f87171",          // Dark mode high contrast red
    background: "#fbe8e4",    // Pale red ground
    backgroundDark: "#2d1515",
    border: "#f5c6cb",
    borderDark: "#991b1b",
    text: "#7f1d1d",          // High contrast deep red text
    textDark: "#fca5a5",
  },
  info: {
    DEFAULT: "#1f55a3",       // Prototype scientific info blue
    tailwind: "#1d4ed8",      // Tailwind blue-700
    dark: "#60a5fa",          // Dark mode blue
    background: "#e6eefa",    // Pale blue ground
    backgroundDark: "#10233b",
    border: "#bcd0ed",
    borderDark: "#1e40af",
    text: "#1e3a8a",          // High contrast deep blue text
    textDark: "#93c5fd",
  },
  scheduleE1: {
    DEFAULT: "#991b1b",       // Statutory Schedule E1 poison warning
    background: "#fef2f2",
    border: "#f87171",
    text: "#7f1d1d",
    badgeBg: "#7f1d1d",
    badgeText: "#ffffff",
  },
} as const;

/**
 * 3. Typography Scales & Sanskrit Font Pairings (AYU-FE-003-03)
 */
export const typographyTokens = {
  fonts: {
    display: "'Lora', Georgia, 'Times New Roman', serif",
    body: "'Figtree', 'Helvetica Neue', Arial, sans-serif",
    sanskrit: "'Noto Serif Devanagari', 'Lora', Georgia, serif",
    mono: "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
  },
  fontSizes: {
    xs: ["11px", { lineHeight: "1.4", letterSpacing: "0.02em" }],
    sm: ["13px", { lineHeight: "1.45", letterSpacing: "0.01em" }],
    base: ["15px", { lineHeight: "1.6", letterSpacing: "0" }],
    lead: ["18px", { lineHeight: "1.5", letterSpacing: "-0.005em" }],
    h4: ["20px", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
    h3: ["24px", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
    h2: ["34px", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
    h1: ["56px", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
  },
  fontWeights: {
    regular: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  sanskritStyles: {
    diacritics: {
      fontFeatureSettings: '"kern" 1, "liga" 1',
      fontStyle: "italic",
    },
    formulation: {
      fontFamily: "'Lora', Georgia, serif",
      letterSpacing: "-0.01em",
      textWrap: "balance",
    },
  },
} as const;

/**
 * 4. Elevation Shadows & Radii (AYU-FE-003-04)
 */
export const elevationTokens = {
  radii: {
    none: "0px",
    sm: "6px",
    md: "10px",              // Default prototype border-radius (--r)
    card: "14px",            // Product and service card radius
    lg: "16px",              // Large hero panels (--r-lg)
    xl: "20px",
    pill: "9999px",          // Badges and chips (--r-pill)
  },
  shadows: {
    none: "none",
    botanical: "0 1px 2px rgba(13,61,41,0.05), 0 8px 24px -12px rgba(13,61,41,0.18)",
    soft: "0 2px 8px -2px rgba(13,61,41,0.08), 0 1px 4px -1px rgba(13,61,41,0.04)",
    elevated: "0 8px 20px -4px rgba(13,61,41,0.12), 0 4px 8px -2px rgba(13,61,41,0.06)",
    modal: "0 20px 32px -8px rgba(13,61,41,0.22), 0 8px 16px -4px rgba(13,61,41,0.12)",
    dark: "0 4px 20px -4px rgba(0,0,0,0.45)",
  },
  chipVariants: {
    default: {
      bg: "#eff5e9",
      color: "#145537",
    },
    gold: {
      bg: "#f6ecd9",
      color: "#8b5a09",
    },
    blue: {
      bg: "#e6eefa",
      color: "#1f55a3",
    },
    red: {
      bg: "#fbe8e4",
      color: "#a33a2b",
    },
    amber: {
      bg: "#fff2d9",
      color: "#a86b00",
    },
    grey: {
      bg: "#eef0ee",
      color: "#4d5a52",
    },
  },
} as const;

/**
 * 5. WCAG 2.1 AA Luminance & Contrast Calculation Helpers (AYU-FE-003-05)
 */

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

/**
 * Converts a hex color string (#rgb, #rrggbb) to an RGB object.
 */
export function hexToRgb(hex: string): RgbColor {
  let cleanHex = hex.replace("#", "").trim();
  if (cleanHex.length === 3) {
    cleanHex = cleanHex
      .split("")
      .map((c) => c + c)
      .join("");
  }
  if (cleanHex.length !== 6) {
    throw new Error(`Invalid hex color: ${hex}`);
  }
  const num = parseInt(cleanHex, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

/**
 * Calculates WCAG 2.1 relative luminance for a given sRGB color.
 * Formula: https://www.w3.org/WAI/GL/wiki/Relative_luminance
 */
export function calculateRelativeLuminance(rgb: RgbColor): number {
  const transform = (val: number): number => {
    const s = val / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  const r = transform(rgb.r);
  const g = transform(rgb.g);
  const b = transform(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculates the WCAG 2.1 contrast ratio between two hex colors.
 * Formula: (L1 + 0.05) / (L2 + 0.05) where L1 is the lighter color luminance.
 */
export function calculateContrastRatio(fgHex: string, bgHex: string): number {
  const lum1 = calculateRelativeLuminance(hexToRgb(fgHex));
  const lum2 = calculateRelativeLuminance(hexToRgb(bgHex));
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  const ratio = (lighter + 0.05) / (darker + 0.05);
  return Math.round(ratio * 100) / 100;
}

/**
 * Validates WCAG 2.1 AA compliance for text.
 * - Normal text requires >= 4.5:1
 * - Large text (>=18pt or >=14pt bold) requires >= 3.0:1
 * - UI components / graphical objects require >= 3.0:1
 */
export function checkWcagCompliance(
  ratio: number,
  isLargeTextOrUi = false,
): { passes: boolean; targetRatio: number; actualRatio: number } {
  const targetRatio = isLargeTextOrUi ? 3.0 : 4.5;
  return {
    passes: ratio >= targetRatio,
    targetRatio,
    actualRatio: ratio,
  };
}

export const ayursetuThemeTokens = {
  brand: brandColors,
  neutral: neutralColors,
  semantic: semanticStatusColors,
  typography: typographyTokens,
  elevation: elevationTokens,
};

export default ayursetuThemeTokens;

