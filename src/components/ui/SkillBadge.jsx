export default function SkillBadge({ name, category }) {
  return (
    <div className="group flex items-center gap-3 rounded-xl border border-white/5 bg-base-800/60 px-4 py-3 transition-all duration-300 hover:border-accent/40 hover:bg-base-800 hover:-translate-y-0.5">
      <span className="h-1.5 w-1.5 rounded-full bg-accent group-hover:bg-accent-light transition-colors" />
      <span className="text-sm font-medium text-slate-200">{name}</span>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-slate-500">
        {category}
      </span>
    </div>
  );
}
