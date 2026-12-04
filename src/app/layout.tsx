import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BUY ME - Find the Best Price",
  description:
    "Compare product prices across Bangladesh stores and save more.",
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
