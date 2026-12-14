const SITE = "https://rishabhtyagi.vercel.app";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-4" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-ink/70 py-2 pl-3 pr-2 backdrop-blur-xl sm:pl-4">
          <a className="flex items-center gap-3 font-semibold" href="/">
            <span className="grid size-10 place-items-center rounded-full bg-brand text-sm font-bold text-ink">RT</span>
            <span className="text-lg tracking-tight">Rishabh Tyagi</span>
          </a>
          <a className="rounded-full bg-brand px-5 py-2.5 font-semibold text-ink transition-colors hover:bg-brand-400" href={`${SITE}/contact`}>
            Let&apos;s talk
          </a>
        </nav>
      </header>

      <main className="sheen relative flex min-h-dvh flex-col justify-end overflow-hidden pt-36 pb-14 sm:pb-20">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="glow absolute top-[-12rem] right-[-8rem] size-[44rem] opacity-60" aria-hidden="true" />
        <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 sm:text-base">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            Open to technical operations roles · Noida, Uttar Pradesh
          </p>
          <h1 className="mt-8 max-w-[15ch] text-display font-semibold tracking-tighter text-balance">
            I keep websites <em className="font-serif font-normal italic text-gradient pr-[0.06em]">fast, findable</em> and wired into the business.
          </h1>
          <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-mute sm:text-xl">
              I started in SEO and moved into the systems underneath it: hosting, deployments, integrations and the lead pipelines that turn traffic into real conversations.
            </p>
            <a
              href={`${SITE}/projects`}
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-brand py-2 pl-6 pr-2 text-lg font-semibold text-ink transition-colors hover:bg-brand-400"
            >
              See my work
              <span className="grid size-10 place-items-center rounded-full bg-ink text-brand transition-transform duration-300 group-hover:-rotate-45">
                <Arrow />
              </span>
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
