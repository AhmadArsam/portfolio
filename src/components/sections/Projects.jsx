import useScrollReveal from "../../hooks/useScrollReveal";
import SectionHeading from "../ui/SectionHeading";
import ProjectCard from "../ui/ProjectCard";
import { projects } from "../../data/portfolio";

export default function Projects() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${
          visible ? "visible" : ""
        }`}
      >
        <SectionHeading
          label="03 — Projects"
          title="What I'm building"
          description="A snapshot of projects I'm working on or have completed as part of my learning path. I add new ones as I keep building."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
