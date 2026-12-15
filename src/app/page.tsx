const SITE = "https://rishabhtyagi.vercel.app";

const SKILLS = ["Technical SEO", "Website Operations", "CI/CD", "CRM Integrations"];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-forest">
        🔵 Preview #2 · Blue accent test · Noida, Uttar Pradesh
      </p>

      <h1 className="mt-8 font-serif text-6xl leading-[0.95] sm:text-8xl lg:text-9xl">
        I keep websites <span className="italic text-forest">fast, findable</span> and wired into the business.
      </h1>

      <div className="mt-14 grid gap-10 border-t-2 border-ink pt-10 md:grid-cols-[1.5fr_1fr]">
        <p className="text-xl leading-relaxed sm:text-2xl">
          I started in SEO and moved into the systems underneath it: hosting, deployments, integrations and the lead
          pipelines that turn traffic into real conversations.
        </p>
        <div className="flex flex-col items-start gap-4">
          <a
            href={`${SITE}/projects`}
            className="bg-forest px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-ink"
          >
            See my work →
          </a>
          <span className="text-sm uppercase tracking-[0.2em] text-ink/60">Open to technical operations roles</span>
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-2 gap-[2px] border-2 border-ink bg-ink sm:grid-cols-4">
        {SKILLS.map((s, i) => (
          <li key={s} className="bg-cream p-6 font-serif text-2xl italic">
            <span className="block font-sans text-xs font-semibold not-italic tracking-[0.2em] text-forest">0{i + 1}</span>
            {s}
          </li>
        ))}
      </ul>
    </main>
  );
}
