import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lexio — Shopify Development & E-commerce Systems",
  description:
    "Lexio builds premium Shopify storefronts, custom integrations, and revenue-focused e-commerce systems for growing businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}