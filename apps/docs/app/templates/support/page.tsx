import { SupportPage } from "@/components/support-page";
import { shareImage } from "@/lib/share-image";
import { pageUrl } from "@/lib/site";
import type { Metadata } from "next";

const title = "Support page template";
const description = "A help page built from the sections: three ways to reach the shop, questions you can search, and more to read.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl("/templates/support") },
  // A page's openGraph replaces the layout's, so the share image is named again.
  openGraph: { title, description, images: [shareImage] },
};

export default function SupportTemplatePage() {
  return <SupportPage />;
}
