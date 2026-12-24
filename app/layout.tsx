import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: { default: "TWIF concept shop: the way it fits", template: "%s | TWIF concept" },
  description:
    "An unofficial design concept for a Nigerian menswear shop that sizes every piece around your measurements.",
  // A concept should never outrank the real brand in search.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:bg-pistachio focus:p-3">
          Skip to content
        </a>
        <p className="bg-pistachio px-4 py-2 text-center text-sm font-medium">
          Unofficial design concept. This is not TWIF&apos;s shop, and nothing here is for sale.
        </p>
        <Header />
        <main id="main" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
