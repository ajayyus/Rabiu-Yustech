import { useEffect } from 'react';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import type { IndustryProject } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: IndustryProject | null;
  onClose: () => void;
  onRequestAudit: (prefill: string) => void;
}

export function ProjectDetailModal({ project, onClose, onRequestAudit }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120d1a]/82 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#d6c6f0]/18 bg-[#1a1325] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-5 top-5 inline-flex size-10 items-center justify-center rounded-lg border border-[#d6c6f0]/15 text-[#b5abc7] transition-colors hover:border-[#9b6bff] hover:text-[#f3eff9]"
        >
          <X className="size-4" />
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#b5abc7]">
          <span className="tabular-nums text-[#b9f34c]">{project.number}</span>
          <span aria-hidden="true">·</span>
          <span>{project.industry}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[#e6ddf4]">{project.domain}</span>
        </div>

        <h3 id="project-modal-title" className="display-h3 mt-3 pr-10 text-[#f3eff9]">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#e6ddf4]">{project.summary}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-[#d6c6f0]/10 bg-[#120d1a] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9b6bff]">Business Context</p>
            <p className="mt-2 text-xs leading-relaxed text-[#e6ddf4]">{project.challenge}</p>
          </div>
          <div className="rounded-xl border border-[#b9f34c]/25 bg-[#120d1a] p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9f34c]">Growth Focus</p>
            <p className="mt-2 text-xs leading-relaxed text-[#e6ddf4]">{project.impact}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b5abc7]">Core Focus Areas</p>
          <p className="mt-2 text-xs text-[#e6ddf4]">{project.focusAreas.join(' · ')}</p>
        </div>

        <ul className="mt-5 space-y-2 border-t border-[#d6c6f0]/10 pt-5">
          {project.deliverables.map((d) => (
            <li key={d} className="flex items-start gap-2.5 text-xs text-[#e6ddf4]">
              <Check className="mt-0.5 size-3.5 shrink-0 text-[#b9f34c]" aria-hidden="true" />
              <span>{d}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestAudit(`Free Audit — Similar to ${project.name}`);
            }}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#b9f34c] px-4 py-2.5 text-xs font-semibold text-[#120d1a] transition-colors hover:bg-[#caef75]"
          >
            <span>Request Free Store Audit</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </button>

          <a
            href={`https://${project.domain}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#d6c6f0]/20 px-4 py-2.5 text-xs font-medium text-[#f3eff9] transition-colors hover:border-[#9b6bff] hover:text-[#b9f34c]"
          >
            <span>Visit {project.domain}</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
