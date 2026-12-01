import type { Metadata } from "next";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";

// A second, independent root layout (see Next.js's "multiple root layouts"
// pattern) — the admin CMS is a deliberately separate, unlocalized branch
// from app/[locale]/..., with its own <html>/<body>. It reuses the exact
// same globals.css design system (glass, brand colors, typography) so the
// CMS visually matches the site it manages, but its own chrome is
// English-only; only the CONTENT it edits is bilingual.
export const metadata: Metadata = {
  title: { template: "%s | Dr. Ayman El-Tanany CMS", default: "Dr. Ayman El-Tanany CMS" },
  robots: { index: false, follow: false },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "480x480" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
