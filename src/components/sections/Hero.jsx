import { profile } from "../../data/portfolio";

export default function Hero() {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden grid-bg"
    >
      {/* درخشش بنفش پشت عنوان */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-violet-600/10 blur-[100px]" />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-24 pb-16 sm:px-8">
        <div className="animate-fade-up" style={{ animationDelay: "0.05s" }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Available for learning opportunities
          </span>
        </div>

        <h1
          className="mt-6 max-w-3xl text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          Hi, I'm {profile.name}.
          <br />
          <span className="bg-gradient-to-r from-accent-light via-accent to-violet-400 bg-clip-text text-transparent">
            Full-Stack Web Developer.
          </span>
        </h1>

        <p
          className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg animate-fade-up"
          style={{ animationDelay: "0.25s" }}
        >
          Computer Science student at Parwan University, focused on{" "}
          <span className="text-slate-200">Laravel</span>,{" "}
          <span className="text-slate-200">PHP</span>, and{" "}
          <span className="text-slate-200">React</span>. I'm building real
          projects to grow into full-stack web development.
        </p>

        <div
          className="mt-10 flex flex-wrap items-center gap-4 animate-fade-up"
          style={{ animationDelay: "0.35s" }}
        >
          <button
            onClick={() => scrollTo("projects")}
            className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-light hover:shadow-lg hover:shadow-accent/25"
          >
            View Projects
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">
              →
            </span>
          </button>
          <button
            onClick={() => scrollTo("contact")}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-white/20 hover:bg-white/5"
          >
            Get in Touch
          </button>
        </div>

        <dl
          className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-white/5 pt-8 animate-fade-up"
          style={{ animationDelay: "0.45s" }}
        >
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-slate-500">
              Focus
            </dt>
            <dd className="mt-1.5 text-sm text-slate-200">Laravel · React</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-slate-500">
              Study
            </dt>
            <dd className="mt-1.5 text-sm text-slate-200">CS @ Parwan</dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-slate-500">
              Location
            </dt>
            <dd className="mt-1.5 text-sm text-slate-200">{profile.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
