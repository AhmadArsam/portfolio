export default function CertificateCard({ cert }) {
  return (
    <div className="group flex items-start gap-4 rounded-xl border border-white/5 bg-base-900/60 p-5 transition-all duration-300 hover:border-accent/40 hover:-translate-y-0.5">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light ring-1 ring-accent/20">
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          <path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-semibold text-white leading-snug">
          {cert.title}
        </h3>
        <p className="mt-1 text-xs text-slate-400">
          {cert.issuer} · <span className="font-mono">{cert.year}</span>
        </p>
      </div>
    </div>
  );
}
