import { profile } from "../../data/portfolio";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-base-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-slate-500">
          © {year} {profile.name}. Built with React & Tailwind.
        </p>
        <div className="flex items-center gap-5 text-sm">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 transition-colors hover:text-white">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 transition-colors hover:text-white">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="text-slate-500 transition-colors hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
