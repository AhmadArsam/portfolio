import useScrollReveal from "../../hooks/useScrollReveal";
import SectionHeading from "../ui/SectionHeading";
import { profile } from "../../data/portfolio";

export default function GitHubSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="github" className="relative py-24 sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${
          visible ? "visible" : ""
        }`}
      >
        <SectionHeading
          label="06 — GitHub"
          title="Code, commits, and progress"
          description="I use GitHub to track what I'm building and to keep my learning visible. Every project here is a step forward."
        />

        <div className="grid gap-6 lg:grid-cols-5">
          {/* کارت اصلی GitHub */}
          <div className="lg:col-span-3">
            <div className="group relative overflow-hidden rounded-2xl border border-white/5 bg-base-900/60 p-8 transition-all duration-300 hover:border-accent/40">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-[80px]" />

              <div className="relative flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/5 text-white ring-1 ring-white/10">
                  <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.07.78 2.15v3.19c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-semibold text-white">
                    GitHub Profile
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    My repositories, commits, and ongoing work.
                  </p>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-light"
                  >
                    Visit Profile
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ستون کناری */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-white/5 bg-base-900/40 p-6">
              <h4 className="font-mono text-xs uppercase tracking-widest text-accent-light">
                Currently working on
              </h4>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <div>
                    <p className="text-slate-200">Laravel E-commerce</p>
                    <p className="text-xs text-slate-500">Admin · Vendor · Customer roles</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <div>
                    <p className="text-slate-200">React fundamentals</p>
                    <p className="text-xs text-slate-500">Components & state management</p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 border-t border-white/5 pt-5">
                <h4 className="font-mono text-xs uppercase tracking-widest text-slate-500">
                  Focus areas
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Laravel", "React", "MySQL", "Tailwind"].map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/5 bg-base-800/80 px-2.5 py-1 font-mono text-[10px] text-slate-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
