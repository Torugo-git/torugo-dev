import React, { useEffect } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import {
  buildProjectQuoteUrl,
  resolveProjectUrl,
} from '../data/projects.js';
import ProjectPreview from './ProjectPreview.jsx';

export default function ProjectDrawer({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const liveHref = resolveProjectUrl(project.liveUrl);
  const quoteHref = buildProjectQuoteUrl(project.quoteTopic);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div
        className="workspace-scroll surface-lux flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-white/[0.07] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.07] bg-[#101014]/95 px-5 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="label-lux">{project.categoryLabel}</p>
            <h3
              id="drawer-project-title"
              className="mt-0.5 truncate font-serif text-xl font-medium tracking-wide text-ivory"
            >
              {project.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="btn-ghost h-8 w-8 shrink-0 p-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual preview */}
        <div className="group">
          <ProjectPreview project={project} />
        </div>

        {/* Drawer content */}
        <div className="flex flex-1 flex-col gap-5 p-5">
          <div className="space-y-1.5">
            <h4 className="label-lux">Visão Geral</h4>
            <p className="text-sm leading-relaxed text-bone/90">
              {project.fullDescription}
            </p>
          </div>

          {/* Technical highlights */}
          {project.stack?.length > 0 && (
            <div className="space-y-2">
              <h4 className="label-lux">Recursos &amp; Tecnologias</h4>
              <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-bone/85"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Extra links (e.g., all 5 Lumina Óticas pages or Danícia mirror) */}
          {project.extraLinks?.length > 0 && (
            <div className="space-y-2">
              <h4 className="label-lux">
                Acessos do Projeto ({project.extraLinks.length})
              </h4>
              <div className="flex flex-col gap-1.5">
                {project.extraLinks.map((link) => (
                  <a
                    key={link.url}
                    href={resolveProjectUrl(link.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex cursor-pointer items-center justify-between rounded-lg border border-white/[0.07] bg-obsidian px-3.5 py-2.5 text-xs font-medium text-bone transition-all duration-300 hover:border-gold/40 hover:bg-elevated hover:text-gold-soft"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gold/80" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Actions pinned cleanly at bottom */}
          <div className="mt-auto flex flex-col gap-2 border-t border-white/[0.07] pt-4">
            <a
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-4 py-2.5 text-xs"
            >
              <span>Abrir Projeto ao Vivo</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost px-4 py-2.5 text-xs font-medium"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              <span>Solicitar Proposta Semelhante</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
