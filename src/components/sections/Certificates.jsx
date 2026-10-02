import useScrollReveal from "../../hooks/useScrollReveal";
import SectionHeading from "../ui/SectionHeading";
import CertificateCard from "../ui/CertificateCard";
import { certificates } from "../../data/portfolio";

export default function Certificates() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="certificates" className="relative py-24 sm:py-32">
      <div
        ref={ref}
        className={`mx-auto max-w-6xl px-5 sm:px-8 reveal ${
          visible ? "visible" : ""
        }`}
      >
        <SectionHeading
          label="04 — Certificates"
          title="Courses & certifications"
          description="Completed through Coursera — part of my ongoing learning in front-end and full-stack development."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <CertificateCard key={cert.title} cert={cert} />
          ))}
        </div>

        <p className="mt-8 text-xs text-slate-500 font-mono">
          * All certificates were completed via Coursera.
        </p>
      </div>
    </section>
  );
}
