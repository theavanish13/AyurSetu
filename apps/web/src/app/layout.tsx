import type { Metadata, Viewport } from "next";
import { Figtree, Lora } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { SkipToContent, OfflineBanner } from "@ayursetu/ui";
import { IconsSprite } from "@/components/shared/icons-sprite";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { ComparisonBar } from "@/components/layout/comparison-bar";
import { AssistantPanel } from "@/components/layout/assistant-panel";
import { BottomNav } from "@/components/layout/bottom-nav";
import { ToTop } from "@/components/layout/to-top";
import { ToastNotification } from "@/components/layout/toast-notification";
import { ModalContainer } from "@/components/layout/modal-container";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--f-body",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--f-display",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "AyurSetu – AYUSH Regulatory Consultancy & Verified Marketplace",
  description:
    "Integrated AYUSH compliance, regulatory licensing, and verified Ayurvedic B2B/B2C marketplace platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${figtree.variable} ${lora.variable}`}>
      <head>
        <meta name="claude:viewport-fit-sides" content="cover" />
      </head>
      <body>
        <Providers>
          {/* Skip Navigation Link for Screen Readers (WCAG 2.1 AA) */}
          <SkipToContent targetId="app" />

          {/* Network Offline Detection Banner (AYU-FE-011-05) */}
          <OfflineBanner />

          {/* SVG Symbol Sprite Sheet */}
          <IconsSprite />

          {/* Site Header */}
          <Header />

          {/* Main Content Area */}
          <main id="app">{children}</main>

          {/* Site Footer */}
          <Footer />

          {/* Floating UI Shell Elements */}
          <CartDrawer />
          <ComparisonBar />
          <ToTop />
          <AssistantPanel />
          <BottomNav />
          <ToastNotification />
          <ModalContainer />
        </Providers>
      </body>
    </html>
  );
}
