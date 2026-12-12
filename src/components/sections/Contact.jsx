import useScrollReveal from "../../hooks/useScrollReveal";
import SectionHeading from "../ui/SectionHeading";
import { profile } from "../../data/portfolio";

export default function Contact() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${
          visible ? "visible" : ""
        }`}
      >
        <SectionHeading
          label="07 — Contact"
          title="Let's get in touch"
          description="I'm open to learning opportunities, collaboration, and junior-friendly freelance projects. Feel free to reach out."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* کارت اصلی تماس */}
          <div className="lg:col-span-2">
            <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-base-900/80 to-base-900/40 p-8">
              <div className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-accent/15 blur-[100px]" />

              <h3 className="relative text-2xl font-bold text-white">
                Have a project or opportunity?
              </h3>
              <p className="relative mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                Send me an email and I'll get back to you as soon as possible.
                I'm currently based in Parwan, Afghanistan and I'm comfortable
                working remotely.
              </p>

              <div className="relative mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6h16v12H4z" />
                    <path d="m4 6 8 7 8-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Send Email
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/20 hover:bg-white/5"
                >
                  View GitHub
                </a>
              </div>

              <div className="relative mt-8 border-t border-white/5 pt-6">
                <p className="font-mono text-xs uppercase tracking-widest text-slate-500">
                  Email
                </p>
                <p className="mt-1.5 break-all font-mono text-sm text-accent-light">
                  {profile.email}
                </p>
              </div>
            </div>
          </div>

          {/* ستون کناری — اطلاعات سریع */}
          <div className="space-y-4">
            <div className="rounded-xl border border-white/5 bg-base-900/60 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent-light ring-1 ring-accent/20">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 21s-8-4.5-8-11a8 8 0 1 1 16 0c0 6.5-8 11-8 11Z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    Location
                  </p>
                  <p className="text-sm text-slate-200">{profile.location}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/5 bg-base-900/60 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent-light ring-1 ring-accent/20">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.27 5.69.41.36.78 1.07.78 2.15v3.19c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    GitHub
                  </p>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-all text-sm text-slate-200 hover:text-white"
                  >
                    {profile.github}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/5 bg-base-900/60 p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent-light ring-1 ring-accent/20">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                    LinkedIn
                  </p>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-all text-sm text-slate-200 hover:text-white"
                  >
                    {profile.linkedin}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
