import { ArrowUpRight } from 'lucide-react';
import ProjectLinks from './ProjectLinks.jsx';

export default function ProjectCard({ project, onOpen }) {
  const { title, category, overview, metrics, highlights, tech, links } = project;

  return (
    <article className="card group flex h-full flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10 sm:p-6">
      <span className="font-mono text-xs uppercase tracking-widest text-accent">{category}</span>

      <h3 className="mt-2 text-xl font-semibold leading-snug text-fg">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{overview}</p>

      {metrics?.length ? (
        <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-line bg-elevated px-2 py-3 text-center transition-colors duration-300 group-hover:border-accent/30"
            >
              <dd className="text-sm font-bold leading-tight text-accent sm:text-base">{m.value}</dd>
              <dt className="mt-1 text-[11px] uppercase tracking-wide text-muted">{m.label}</dt>
            </div>
          ))}
        </dl>
      ) : null}

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-fg">Highlights</p>
        <ul className="mt-2 space-y-1.5">
          {highlights.map((h) => (
            <li key={h} className="flex gap-2 text-sm text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
        {tech.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <ProjectLinks links={links} title={title} />
          <button
            type="button"
            onClick={() => onOpen(project)}
            aria-haspopup="dialog"
            aria-label={`View details of ${title}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-fg transition-colors hover:text-accent"
          >
            Details
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
