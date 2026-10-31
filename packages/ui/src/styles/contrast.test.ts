/**
 * Automated WCAG 2.1 AA Contrast Ratio Verification Suite
 * Subtask AYU-FE-003-05
 * 
 * Asserts that all brand colors, neutral grounds, semantic status badges, and buttons
 * achieve WCAG 2.1 AA standards (minimum 4.5:1 for normal text, 3.0:1 for large text/UI components).
 */

import {
  brandColors,
  neutralColors,
  semanticStatusColors,
  calculateContrastRatio,
  checkWcagCompliance,
} from "./tokens";

interface ContrastTestCase {
  name: string;
  fg: string;
  bg: string;
  isLargeTextOrUi?: boolean;
  minRatio?: number;
}

const testCases: ContrastTestCase[] = [
  // 1. Core Typography on Neutral Grounds
  {
    name: "Herbal Ink on Paper (Light Mode Main Body)",
    fg: neutralColors.ink,
    bg: neutralColors.paper,
    minRatio: 4.5,
  },
  {
    name: "Herbal Ink on Mist Ground (Product Grids & Banners)",
    fg: neutralColors.ink,
    bg: neutralColors.mist,
    minRatio: 4.5,
  },
  {
    name: "Herbal Ink on Cream Ground (Apothecary Panels)",
    fg: neutralColors.ink,
    bg: neutralColors.cream,
    minRatio: 4.5,
  },
  {
    name: "Forest Heading on Paper (Display Serif Titles)",
    fg: brandColors.forest.DEFAULT,
    bg: neutralColors.paper,
    minRatio: 4.5,
  },
  {
    name: "Forest-2 on Mist Ground (Navigation & Links)",
    fg: brandColors.forest.forest2,
    bg: neutralColors.mist,
    minRatio: 4.5,
  },
  {
    name: "Muted Text on Paper (Secondary Meta & Subtitles)",
    fg: neutralColors.mute,
    bg: neutralColors.paper,
    minRatio: 4.5,
  },

  // 2. Interactive Buttons & CTA Elements
  {
    name: "White Text on Primary Forest Button",
    fg: "#ffffff",
    bg: brandColors.forest.DEFAULT,
    minRatio: 4.5,
  },
  {
    name: "White Text on Dark Forest Button (Gradient Stop)",
    fg: "#ffffff",
    bg: brandColors.forest.dark,
    minRatio: 4.5,
  },
  {
    name: "White Text on Dark Gold CTA Button",
    fg: "#ffffff",
    bg: brandColors.gold.dark,
    minRatio: 4.5,
  },
  {
    name: "Leaf Green on Paper (Graphical Icons / Large Badges)",
    fg: brandColors.leaf.DEFAULT,
    bg: neutralColors.paper,
    isLargeTextOrUi: true,
    minRatio: 3.0,
  },

  // 3. Semantic Status Indicators (Light Mode AYUSH Badges)
  {
    name: "Verified Green Text on Verified Background",
    fg: semanticStatusColors.verified.text,
    bg: semanticStatusColors.verified.background,
    minRatio: 4.5,
  },
  {
    name: "Pending Amber Text on Pending Background",
    fg: semanticStatusColors.pending.text,
    bg: semanticStatusColors.pending.background,
    minRatio: 4.5,
  },
  {
    name: "Deficient Red Text on Deficient Background",
    fg: semanticStatusColors.deficient.text,
    bg: semanticStatusColors.deficient.background,
    minRatio: 4.5,
  },
  {
    name: "Scientific Info Blue Text on Info Background",
    fg: semanticStatusColors.info.text,
    bg: semanticStatusColors.info.background,
    minRatio: 4.5,
  },
  {
    name: "Statutory Schedule E1 Poison Warning Text on Alert BG",
    fg: semanticStatusColors.scheduleE1.text,
    bg: semanticStatusColors.scheduleE1.background,
    minRatio: 4.5,
  },
  {
    name: "Schedule E1 White Badge Text on Warning Badge BG",
    fg: semanticStatusColors.scheduleE1.badgeText,
    bg: semanticStatusColors.scheduleE1.badgeBg,
    minRatio: 4.5,
  },

  // 4. Dark Mode Palette Pairs
  {
    name: "Dark Mode Ink on Dark Canvas",
    fg: neutralColors.inkDark,
    bg: neutralColors.surfaceDark,
    minRatio: 4.5,
  },
  {
    name: "Dark Mode Ink on Dark Elevated Card",
    fg: neutralColors.inkDark,
    bg: neutralColors.cardDark,
    minRatio: 4.5,
  },
  {
    name: "Dark Mode Muted Text on Dark Canvas",
    fg: neutralColors.muteDark,
    bg: neutralColors.surfaceDark,
    minRatio: 4.5,
  },
  {
    name: "Dark Mode Verified Text on Dark Verified Background",
    fg: semanticStatusColors.verified.textDark,
    bg: semanticStatusColors.verified.backgroundDark,
    minRatio: 4.5,
  },
  {
    name: "Dark Mode Pending Text on Dark Pending Background",
    fg: semanticStatusColors.pending.textDark,
    bg: semanticStatusColors.pending.backgroundDark,
    minRatio: 4.5,
  },
  {
    name: "Dark Mode Deficient Text on Dark Deficient Background",
    fg: semanticStatusColors.deficient.textDark,
    bg: semanticStatusColors.deficient.backgroundDark,
    minRatio: 4.5,
  },
  {
    name: "Dark Mode Info Text on Dark Info Background",
    fg: semanticStatusColors.info.textDark,
    bg: semanticStatusColors.info.backgroundDark,
    minRatio: 4.5,
  },
];

export function runContrastVerification(): {
  total: number;
  passed: number;
  failed: number;
  results: Array<{ name: string; ratio: number; target: number; passes: boolean }>;
} {
  let passed = 0;
  let failed = 0;
  const results: Array<{ name: string; ratio: number; target: number; passes: boolean }> = [];

  for (const tc of testCases) {
    const ratio = calculateContrastRatio(tc.fg, tc.bg);
    const target = tc.minRatio ?? (tc.isLargeTextOrUi ? 3.0 : 4.5);
    const compliance = checkWcagCompliance(ratio, tc.isLargeTextOrUi);
    const ok = tc.minRatio ? ratio >= tc.minRatio : compliance.passes;

    if (ok) {
      passed++;
    } else {
      failed++;
    }

    results.push({
      name: tc.name,
      ratio,
      target,
      passes: ok,
    });
  }

  return {
    total: testCases.length,
    passed,
    failed,
    results,
  };
}

// If executed directly via ts-node / node, print results and assert zero failures
if (require.main === module) {
  console.log("============================================================");
  console.log("AyurSetu WCAG 2.1 AA Design Token Contrast Verification");
  console.log("============================================================\n");

  const summary = runContrastVerification();
  for (const res of summary.results) {
    const status = res.passes ? "PASS" : "FAIL";
    console.log(`[${status}] ${res.name}: ${res.ratio}:1 (Target: >= ${res.target}:1)`);
  }

  console.log(`\nTotal: ${summary.total} | Passed: ${summary.passed} | Failed: ${summary.failed}`);
  if (summary.failed > 0) {
    console.error("WCAG 2.1 AA Contrast verification failed!");
    process.exit(1);
  } else {
    console.log("All color token pairs satisfy WCAG 2.1 AA standards!");
    process.exit(0);
  }
}
