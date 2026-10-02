export default function SectionHeading({ label, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <span className="font-mono text-xs uppercase tracking-widest text-accent-light">
        {label}
      </span>
      <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-slate-400 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
