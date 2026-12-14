import type { Metadata } from "next";
import Link from "next/link";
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
      <body className="min-h-dvh bg-cream font-sans text-ink">
        {/* Navbar lives in the layout so every page gets it */}
        <header className="border-b-2 border-ink">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
            <Link className="font-serif text-3xl italic" href="/">
              Rishabh Tyagi
            </Link>
            <div className="flex items-center gap-6 text-sm font-semibold uppercase tracking-[0.2em]">
              <Link className="hover:text-forest hover:underline underline-offset-4" href="/">
                Home
              </Link>
              <Link className="hover:text-forest hover:underline underline-offset-4" href="/about">
                About
              </Link>
              <a className="border-2 border-ink px-4 py-2 transition-colors hover:bg-ink hover:text-cream" href="https://rishabhtyagi.vercel.app/contact">
                Contact
              </a>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
