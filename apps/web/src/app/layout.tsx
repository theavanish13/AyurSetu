import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "AyurSetu – AYUSH Regulatory Consultancy & Marketplace",
  description:
    "Integrated AYUSH compliance, regulatory licensing, and verified Ayurvedic B2B/B2C marketplace platform.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
