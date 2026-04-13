import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stake — Discover High-Growth Property Investments",
  description:
    "Join the CEG Equity Token batch. Start building your portfolio with fractional ownership of global premium real estate assets.",
  openGraph: {
    title: "Stake — Discover High-Growth Property Investments",
    description:
      "Fractional ownership of premium global real estate. Start earning from $150.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
