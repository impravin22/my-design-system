import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

// Only the Blend N Bubbles theme uses it, so the browser fetches it when that theme is on.
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", display: "swap", preload: false });

const description =
  "A public design system with three-layer W3C tokens, twenty accessible React components, and a shadcn-compatible registry.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "My Design System",
    template: "%s · My Design System",
  },
  description,
  applicationName: "My Design System",
  openGraph: {
    type: "website",
    siteName: "My Design System",
    title: "My Design System",
    description,
    url: getSiteUrl(),
  },
  twitter: {
    card: "summary_large_image",
    title: "My Design System",
    description,
  },
};

const themeBoot =
  'try{var t=localStorage.getItem("mds-theme");var allowed=["light","dark","high-contrast","blend-n-bubbles"];if(t&&allowed.indexOf(t)!==-1)document.documentElement.setAttribute("data-theme",t);}catch(e){}';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${openSans.variable} h-full`} suppressHydrationWarning>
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
