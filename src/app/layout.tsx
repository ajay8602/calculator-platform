import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Calcwise — Find the right calculator",
  description: "Describe what you need to work out or browse calculators. Start free as a guest, with no account required.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
