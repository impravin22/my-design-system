import { ShopPage } from "@/components/section-previews";
import { shareImage } from "@/lib/share-image";
import { pageUrl } from "@/lib/site";
import type { Metadata } from "next";

const title = "Shop page template";
const description = "A whole page built from the sections: header, hero, menu shelf, bento tiles, quote, questions, call to action and footer.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageUrl("/templates") },
  // A page's openGraph replaces the layout's, so the share image is named again.
  openGraph: { title, description, images: [shareImage] },
};

export default function TemplatesPage() {
  return <ShopPage />;
}
