import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { PremiumDarkBackground } from "./components/PremiumDarkBackground";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const SITE = "https://usely.dev";

export const metadata: Metadata = {
  title: "Usely - Real-Time Prediction Market Data",
  description:
    "Sub-second data feeds for Kalshi & Polymarket traders. Weather, politics, crypto, macro. See reality before markets price it in.",
  openGraph: {
    title: "Usely - Real-Time Prediction Market Data",
    description:
      "Sub-second data feeds for Kalshi & Polymarket traders. Weather, politics, crypto, macro.",
    type: "website",
    url: SITE,
    images: [{ url: `${SITE}/og.png`, width: 1200, height: 630, alt: "Usely" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Usely - Real-Time Prediction Market Data",
    description: "Sub-second data feeds for Kalshi & Polymarket traders.",
    images: [`${SITE}/og.png`],
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased">
      <head>
        <style dangerouslySetInnerHTML={{ __html: "html,body{background:#030303!important;min-height:100vh;min-width:100vw;overflow-x:hidden}" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Usely",
              url: "https://usely.dev",
              description:
                "Real-time prediction market data infrastructure for traders.",
              foundingDate: "2026",
            }),
          }}
        />
      </head>
      <body className={`min-h-screen bg-[#030303] text-white ${inter.className}`}>
        <PremiumDarkBackground />
        <a href="#main" className="sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:block focus:w-auto focus:h-auto focus:p-3 focus:bg-white focus:text-black focus:rounded focus:outline-none">
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
