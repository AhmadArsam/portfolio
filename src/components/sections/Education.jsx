import useScrollReveal from "../../hooks/useScrollReveal";
import SectionHeading from "../ui/SectionHeading";
import { education } from "../../data/portfolio";

export default function Education() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent/5 blur-[100px]" />

      <div
        ref={ref}
        className={`relative mx-auto max-w-6xl px-5 sm:px-8 reveal ${
          visible ? "visible" : ""
        }`}
      >
        <SectionHeading
          label="05 — Education"
          title="Academic background"
        />

        <div className="relative max-w-3xl">
          {/* خط عمودی تایم‌لاین */}
          <div className="absolute left-3 top-3 bottom-3 w-px bg-gradient-to-b from-accent/60 via-white/10 to-transparent" />

          {education.map((edu) => (
            <div key={edu.institution} className="relative pl-12">
              {/* نقطه تایم‌لاین */}
              <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-accent/40 bg-base-950">
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>

              <div className="rounded-2xl border border-white/5 bg-base-900/60 p-6 transition-colors hover:border-accent/30">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {edu.degree} · {edu.field}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300">
                    Expected {edu.expected}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-8-4.5-8-11a8 8 0 1 1 16 0c0 6.5-8 11-8 11Z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {edu.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
