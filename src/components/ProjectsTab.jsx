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
      {/* Compact top bar: Editorial Title + 1-line clickable filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="heading-lux">Projetos em Produção</h2>
          <p className="mt-0.5 text-xs text-titanium">
            Explore lojas virtuais, cardápios e sistemas operando ao vivo.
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
                className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? 'chip-active'
                    : 'border border-white/10 bg-[#141418] text-bone hover:border-gold/40 hover:text-gold-soft'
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
              className="card-lux group flex flex-col overflow-hidden hover:bg-elevated"
            >
              {/* Clickable 16:9 preview opens the live project directly */}
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir ${project.name} ao vivo`}
                className="block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                <ProjectPreview project={project} />
              </a>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-4">
                <p className="label-lux">{project.categoryLabel}</p>
                <h3 className="mt-1 text-[15px] font-semibold tracking-tight text-ivory">
                  {project.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-titanium">
                  {project.shortDescription}
                </p>

                {/* Card footer: brushed gold primary CTA + hairline secondary button */}
                <div className="mt-4 flex items-center gap-2 pt-1">
                  <a
                    href={liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold flex-1 px-3 py-2 text-xs"
                  >
                    <span>Abrir ao Vivo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="btn-ghost px-3 py-2 text-xs font-medium"
                  >
                    <Info className="h-3.5 w-3.5 text-titanium transition-colors group-hover:text-bone" />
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
