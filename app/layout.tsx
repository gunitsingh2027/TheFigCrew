import type { Metadata, Viewport } from "next";
import { Curtain, Drawer, Footer, Loader } from "@/components/site/Chrome";
import { Header } from "@/components/site/Header";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "The Fig Crew",
  robots: { index: false, follow: false },
  icons: {
    icon: { url: "/assets/favicon.svg", type: "image/svg+xml" },
    apple: "/assets/apple-touch-icon-180.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4F2EE",
};

/* Runs before first paint: opt in to motion styles, and flag a first visit for the preloader. */
const BOOT = `{const h=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('js');try{if(!sessionStorage.getItem('tfc-seen'))h.classList.add('first')}catch(e){}}}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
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
      </body>
    </html>
  );
}
