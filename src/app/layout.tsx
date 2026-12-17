import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  axes: ["opsz"],
});

const siteUrl = "https://hrihaan.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hrihaan Bhutani",
    template: "%s · Hrihaan Bhutani",
  },
  description:
    "Hrihaan Bhutani works on how the environment affects students, physically and socially. Co-founder of RISE and former Student Board Trustee. Dublin, CA · Class of 2027.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Hrihaan Bhutani",
    title: "Hrihaan Bhutani",
    description:
      "Co-founder of RISE, researcher, former Student Board Trustee. Dublin, CA · Class of 2027.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hrihaan Bhutani",
    description:
      "Co-founder of RISE, researcher, former Student Board Trustee. Dublin, CA · Class of 2027.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#f8faf7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={bricolage.variable}
    >
      <body>
        <a href="#main" className="skip">
          skip to content
        </a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
