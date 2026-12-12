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
          title="Selected work"
          description="Explore the source for this site and three demos I built to practice search, validation and database queries."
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
