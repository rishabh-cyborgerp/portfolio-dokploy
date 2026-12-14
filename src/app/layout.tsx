import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rishabh Tyagi — Websites, Technical SEO & Web Operations",
  description:
    "Cross-functional digital professional working across website operations, technical SEO, deployments, integrations and growth campaigns. Based in Hyderabad, India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable} antialiased`}>
      <body className="min-h-dvh bg-ink font-sans text-white">{children}</body>
    </html>
  );
}
