import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not found",
};

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted-foreground">That route is not part of the design system docs.</p>
      <Link href="/" className="mt-6 inline-flex text-sm font-medium text-primary underline-offset-4 hover:underline">
        Back to the overview
      </Link>
    </main>
  );
}
