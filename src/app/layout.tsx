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
      <body className="min-h-dvh bg-ink font-sans text-white">
        {/* Navbar lives in the layout so every page gets it */}
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
          <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-ink/70 py-2 pl-3 pr-2 backdrop-blur-xl sm:pl-4">
            <Link className="flex items-center gap-3 font-semibold" href="/">
              <span className="grid size-10 place-items-center rounded-full bg-brand text-sm font-bold text-ink">RT</span>
              <span className="hidden text-lg tracking-tight sm:block">Rishabh Tyagi</span>
            </Link>
            <div className="flex items-center gap-1">
              <Link className="rounded-full px-4 py-2 font-medium text-white/65 transition-colors hover:text-white" href="/">
                Home
              </Link>
              <Link className="rounded-full px-4 py-2 font-medium text-white/65 transition-colors hover:text-white" href="/about">
                About
              </Link>
              <a className="ml-2 rounded-full bg-brand px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-brand-400" href="https://rishabhtyagi.vercel.app/contact">
                Let&apos;s talk
              </a>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
