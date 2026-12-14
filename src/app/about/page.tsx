import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — Rishabh Tyagi" };

export default function About() {
  return (
    <main className="sheen relative min-h-dvh overflow-hidden pt-40 pb-20">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-3xl px-5 sm:px-8">
        <p className="mb-6 inline-block rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-ink">
          🔍 Preview deployment — this is NOT live yet
        </p>
        <h1 className="text-5xl font-semibold tracking-tighter sm:text-7xl">
          About <em className="font-serif font-normal italic text-gradient">me</em>
        </h1>
        <p className="mt-8 text-lg leading-relaxed text-mute sm:text-xl">
          I started in SEO and moved into the systems underneath it: hosting, deployments, integrations and the lead
          pipelines that turn traffic into real conversations.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-mute sm:text-xl">
          This page exists to test routing on Dokploy: if you can read it at <code className="text-brand">/about</code>,
          the second route works.
        </p>
      </div>
    </main>
  );
}
