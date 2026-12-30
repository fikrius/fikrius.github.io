import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";

const mona = localFont({
  src: "./mona-sans.woff2",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const siteUrl = process.env.SITE_URL || "http://localhost:3000";
const title = "Fikri Ahmadi, software engineer";
const description =
  "The work journey of Fikri Ahmadi, a software engineer from Klaten, Central Java: freelance Laravel, five years of e-commerce backends, and now enterprise systems.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "profile", url: siteUrl, images: [`${siteUrl}/share.png`] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={mona.variable}>
      <body>{children}</body>
    </html>
  );
}
