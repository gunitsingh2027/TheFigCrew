import type { Metadata, Viewport } from "next";
import { Curtain, Drawer, Footer, Loader } from "@/components/site/Chrome";
import { Header } from "@/components/site/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { JsonLd } from "@/components/JsonLd";
import { organization, website } from "@/lib/schema";
import { FORM_ENDPOINT, SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "The Fig Crew",
  description:
    "Founder-led growth consulting for stalled businesses: strategy, marketing, SEO/AEO/GEO, websites and AI automation in one crew.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: { type: "website", siteName: "The Fig Crew", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  referrer: "strict-origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/assets/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/assets/apple-touch-icon-180.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F2EE",
};

/*
 * Content Security Policy. GitHub Pages can't send security headers, so it is set with a meta tag.
 * Inline scripts/styles are needed for Next.js hydration data and the motion engine's inline styles.
 */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://images.unsplash.com",
  "media-src 'self' https://assets.mixkit.co",
  "font-src 'self'",
  `connect-src 'self'${FORM_ENDPOINT ? " " + new URL(FORM_ENDPOINT).origin : ""}`,
  "frame-src 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join("; ");

/* Runs before first paint: opt in to motion styles, and flag a first visit for the preloader. */
const BOOT = `{const h=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('js');try{if(!sessionStorage.getItem('tfc-seen'))h.classList.add('first')}catch(e){}}}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP} />
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
        <link rel="preload" href="/fonts/figtree-600.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>
        <Loader />
        <Curtain />
        <a className="sr" href="#main">
          Skip to content
        </a>
        <Header />
        <Drawer />
        {children}
        <Footer />
        <MotionProvider />
        <JsonLd data={organization} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}
