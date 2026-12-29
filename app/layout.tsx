import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { wedding } from "@/lib/config";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

/**
 * WhatsApp fetches og:image from an absolute URL, so it must point at THIS
 * deployment's domain. On Vercel, use the project's production domain;
 * locally / elsewhere fall back to the URL in lib/config.ts.
 */
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : wedding.seo.url;

/** Stable static JPEG — WhatsApp rejects / mishandles hashed Next.js OG routes */
const OG_IMAGE = new URL(wedding.seo.ogImage, SITE_URL).toString();

export const metadata: Metadata = {
  title: wedding.seo.title,
  description: wedding.seo.description,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: `${wedding.groom} & ${wedding.bride} Wedding`,
    title: wedding.seo.title,
    description: wedding.seo.description,
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${wedding.groom} & ${wedding.bride} — Wedding Invitation · ${wedding.weddingDateDisplay}`,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: wedding.seo.title,
    description: wedding.seo.description,
    images: [OG_IMAGE],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f7f2",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        {/* Explicit tags WhatsApp reads most reliably */}
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:secure_url" content={OG_IMAGE} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <link rel="image_src" href={OG_IMAGE} />
      </head>
      <body
        className="antialiased overflow-x-hidden min-h-screen font-sans"
        style={{ background: "var(--ivory)", color: "var(--ink)" }}
      >
        {children}
      </body>
    </html>
  );
}
