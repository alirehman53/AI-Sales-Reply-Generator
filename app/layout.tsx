// ─────────────────────────────────────────────────────────────────────────────
// app/layout.tsx
// Root layout — wraps every page. Sets metadata, fonts, and global CSS.
// ─────────────────────────────────────────────────────────────────────────────

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SalesReply AI — Turn Messages Into Sales",
  description:
    "Paste any customer message and get a high-converting sales reply in seconds. Powered by Gemini AI.",
  keywords: [
    "sales reply generator",
    "AI sales tool",
    "customer message AI",
    "Gemini AI sales",
    "sales copywriting AI",
  ],
  authors: [{ name: "SalesReply AI" }],
  openGraph: {
    title: "SalesReply AI — Turn Messages Into Sales",
    description: "Generate high-converting sales replies in seconds with AI.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
