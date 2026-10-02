import useScrollReveal from "../../hooks/useScrollReveal";
import SectionHeading from "../ui/SectionHeading";
import { profile } from "../../data/portfolio";

export default function About() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${
          visible ? "visible" : ""
        }`}
      >
        <SectionHeading
          label="01 — About"
          title="A CS student building toward full-stack development"
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 text-slate-400 leading-relaxed lg:col-span-3">
            <p>
              I'm <span className="text-slate-200">Ahmad Arsam</span>, a
              Computer Science student at{" "}
              <span className="text-slate-200">Parwan University</span> in
              Afghanistan. I'm working toward becoming a full-stack web
              developer, and I'm developing my skills through real projects
              and continuous, deliberate learning.
            </p>
            <p>
              My current focus is on{" "}
              <span className="text-slate-200">Laravel</span> and{" "}
              <span className="text-slate-200">PHP</span> on the backend, and{" "}
              <span className="text-slate-200">React</span> on the frontend —
              along with the surrounding fundamentals like{" "}
              <span className="text-slate-200">MySQL</span>,{" "}
              <span className="text-slate-200">JavaScript</span>, and modern
              CSS with Tailwind and Bootstrap.
            </p>
            <p>
              I'm at an early stage in my journey and I treat every project as
              a chance to sharpen the basics: clean structure, readable code,
              and understanding how the pieces of a web app fit together.
            </p>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-white/5 bg-base-900/60 p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-accent-light">
                Quick facts
              </h3>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ["Name", profile.name],
                  ["Role", "Full-Stack Web Developer (Early Career)"],
                  ["University", "Parwan University"],
                  ["Field", "Computer Science — BS"],
                  ["Expected graduation", "2027"],
                  ["Location", profile.location],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex justify-between gap-4 border-b border-white/5 pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-right text-slate-200">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
