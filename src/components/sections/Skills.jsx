import useScrollReveal from "../../hooks/useScrollReveal";
import SectionHeading from "../ui/SectionHeading";
import SkillBadge from "../ui/SkillBadge";
import { skills } from "../../data/portfolio";

const CATEGORIES = ["Frontend", "Backend", "Database", "Tools"];

export default function Skills() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/5 blur-[100px]" />

      <div
        ref={ref}
        className={`relative mx-auto max-w-6xl px-5 sm:px-8 reveal ${
          visible ? "visible" : ""
        }`}
      >
        <SectionHeading
          label="02 — Skills"
          title="Technologies I work with"
          description="The tools and languages I use in my projects and learning path — no more, no less."
        />

        <div className="grid gap-10 md:grid-cols-2">
          {CATEGORIES.map((cat) => {
            const items = skills.filter((s) => s.category === cat);
            if (!items.length) return null;
            return (
              <div key={cat}>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-slate-500">
                  {cat}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((s) => (
                    <SkillBadge key={s.name} {...s} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
