import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  resolveProjectUrl,
} from '../data/projects.js';
import ProjectPreview from './ProjectPreview.jsx';

export default function ProjectsTab({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      stores: PROJECTS.filter((p) => p.category === 'stores').length,
      systems: PROJECTS.filter((p) => p.category === 'systems').length,
    }),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section aria-label="Vitrine de projetos" className="space-y-5">
      {/* Compact top bar: Title + 1-line clickable filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-zinc-50">
            Projetos no Ar
          </h2>
          <p className="text-xs text-zinc-400">
            Clique para testar as lojas, cardápios e sistemas ao vivo.
          </p>
        </div>

        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0"
          role="group"
          aria-label="Filtrar projetos por categoria"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            const label =
              cat.id === 'all' ? `${cat.label} (${counts.all})` : cat.label;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-inset ring-emerald-500/30'
                    : 'bg-[#111114] text-zinc-400 ring-1 ring-inset ring-white/10 hover:bg-[#18181B] hover:text-zinc-100'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Compact visual grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => {
          const liveHref = resolveProjectUrl(project.liveUrl);

          return (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#111114] transition-colors hover:border-white/20"
            >
              {/* Clickable 16:9 preview opens the live project directly */}
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir ${project.name} ao vivo`}
                className="block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <ProjectPreview project={project} />
              </a>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-4">
                <p className="text-[11px] font-medium text-zinc-500">
                  {project.categoryLabel}
                </p>
                <h3 className="mt-0.5 text-sm font-semibold tracking-tight text-zinc-50">
                  {project.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {project.shortDescription}
                </p>

                {/* Card footer: clear primary action + discrete details button */}
                <div className="mt-4 flex items-center gap-2 pt-1">
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  >
                    <span>Abrir ao Vivo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-transparent px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.04] hover:text-zinc-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                  >
                    <Info className="h-3.5 w-3.5 text-zinc-400" />
                    <span>Detalhes</span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
