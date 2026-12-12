import { ExternalLink, Github } from 'lucide-react';

// Only real http(s) URLs become buttons. Anything else is treated as "not available yet".
const isUrl = (value) => typeof value === 'string' && /^https?:\/\//i.test(value.trim());

export default function ProjectLinks({ links = {}, title }) {
  const hasCode = isUrl(links.code);
  const hasDemo = isUrl(links.demo);

  return (
    <div className="flex flex-wrap items-center gap-3">
      {hasCode ? (
        <a
          href={links.code}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub repository for ${title} (opens in a new tab)`}
          className="btn-primary !px-4 !py-2.5"
        >
          <Github size={16} aria-hidden="true" />
          GitHub
        </a>
      ) : (
        <span className="btn-disabled !px-4 !py-2.5">
          <Github size={16} aria-hidden="true" />
          Repository link coming soon
        </span>
      )}

      {/* The live demo button only appears when a verified URL has been added in projects.js */}
      {hasDemo ? (
        <a
          href={links.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo of ${title} (opens in a new tab)`}
          className="btn-secondary !px-4 !py-2.5"
        >
          <ExternalLink size={16} aria-hidden="true" />
          Live Demo
        </a>
      ) : null}
    </div>
  );
}
