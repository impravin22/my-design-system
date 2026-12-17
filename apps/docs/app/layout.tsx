import type { Metadata } from "next";
import { Hanken_Grotesk, Open_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { basePathFromEnv } from "@/lib/base-path";
import { shareImage } from "@/lib/share-image";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken-grotesk", display: "swap" });

// Only the Blend N Bubbles theme uses it, so the browser fetches it when that theme is on.
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", display: "swap", preload: false });

const description =
  "A public design system with three-layer W3C tokens, twenty accessible React components, and a shadcn-compatible registry.";

const basePath = basePathFromEnv();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "My Design System",
    template: "%s · My Design System",
  },
  description,
  applicationName: "My Design System",
  // Listed by hand from public/: with an SVG icon in app/, the build leaves out the .ico link that
  // browsers without SVG icons need.
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: "48x48", type: "image/x-icon" },
      { url: `${basePath}/icon.svg`, sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: `${basePath}/apple-icon.png`, sizes: "180x180", type: "image/png" },
  },
  openGraph: {
    type: "website",
    siteName: "My Design System",
    title: "My Design System",
    description,
    url: getSiteUrl(),
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Design System",
    description,
    images: [shareImage],
  },
};

const themeBoot =
  'try{var t=localStorage.getItem("mds-theme");var allowed=["light","dark","high-contrast","blend-n-bubbles"];if(t&&allowed.indexOf(t)!==-1)document.documentElement.setAttribute("data-theme",t);}catch(e){}';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${hankenGrotesk.variable} ${openSans.variable} h-full`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground antialiased">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
