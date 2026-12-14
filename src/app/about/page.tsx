import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — Rishabh Tyagi" };

export default function About() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="inline-block bg-forest px-4 py-1.5 text-sm font-semibold uppercase tracking-[0.2em] text-cream">
        🔍 Preview deployment — this is NOT live yet
      </p>

      <div className="mt-10 grid gap-12 md:grid-cols-[1fr_1.6fr]">
        <h1 className="font-serif text-7xl leading-none sm:text-9xl">
          About <span className="italic text-forest">me</span>
        </h1>
        <div className="space-y-6 border-l-2 border-ink pl-8 text-xl leading-relaxed">
          <p>
            I started in SEO and moved into the systems underneath it: hosting, deployments, integrations and the lead
            pipelines that turn traffic into real conversations.
          </p>
          <p className="text-ink/70">
            This page exists to test routing on Dokploy: if you can read it at{" "}
            <code className="bg-ink px-2 py-0.5 text-base text-cream">/about</code>, the second route works.
          </p>
        </div>
      </div>
    </main>
  );
}
