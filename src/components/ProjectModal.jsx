import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import ProjectLinks from './ProjectLinks.jsx';

// Detailed project view built on the native <dialog> element:
// it traps focus, closes with Esc and restores focus to the button that opened it.
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return undefined;
    const opener = document.activeElement; // restore focus here when the popup closes
    if (typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      if (dialog.open) dialog.close();
      if (opener && typeof opener.focus === 'function' && document.contains(opener)) opener.focus();
    };
  }, []);

  const titleId = `modal-title-${project.id}`;

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // A click directly on the <dialog> element is a click on the backdrop
        if (e.target === ref.current) onClose();
      }}
      className="modal m-auto max-h-[90vh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-2xl border border-line bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/70"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">{project.category}</p>
            <h3 id={titleId} className="mt-2 text-2xl font-bold text-fg">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line text-muted hover:border-accent/60 hover:text-accent"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-base leading-relaxed text-muted">{project.overview}</p>

        {project.metrics?.length ? (
          <dl className="mt-6 grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-xl border border-line bg-elevated px-3 py-4 text-center">
                <dd className="text-base font-bold text-accent sm:text-lg">{m.value}</dd>
                <dt className="mt-1 text-xs uppercase tracking-wide text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        ) : null}

        <div className="mt-6">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-fg">Key features</h4>
          <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-2 text-sm text-muted">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-line pt-5">
          <ProjectLinks links={project.links} title={project.title} />
        </div>
      </div>
    </dialog>
  );
}
