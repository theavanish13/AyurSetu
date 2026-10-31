import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { SkipToContent, OfflineBanner } from "@ayursetu/ui";

export const metadata: Metadata = {
  title: "AyurSetu – Operations & Compliance Administration",
  description:
    "Enterprise administration, moderation, and case management backoffice.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Providers>
          <SkipToContent targetId="main-content" />
          <OfflineBanner />
          <div id="main-content">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
