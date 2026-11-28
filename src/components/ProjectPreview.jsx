import React, { useState } from 'react';
import { Globe } from 'lucide-react';

/**
 * 16:9 visual thumbnail for each project.
 * Loads public/previews/<id>.webp with a subtle hover zoom.
 * Falls back to a clean browser-frame mockup until the real screenshot is added.
 */
export default function ProjectPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const base = import.meta.env.BASE_URL || '/';
  const previewSrc = `${base}previews/${project.id}.webp`;

  return (
    <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-[#0C0C0F]">
      {!imgFailed ? (
        <img
          src={previewSrc}
          alt={`Prévia visual do projeto ${project.name}`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col bg-[#0D0D11] p-3 transition-transform duration-300 ease-out group-hover:scale-[1.02]">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 rounded-t-md border border-white/10 bg-[#141418] px-2.5 py-1.5">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded bg-[#09090B] px-2 py-0.5 text-[10px] font-mono text-zinc-400">
              <Globe className="h-2.5 w-2.5 shrink-0 text-zinc-500" />
              <span className="truncate">{project.displayUrl}</span>
            </div>
          </div>

          {/* Minimal viewport canvas */}
          <div className="flex flex-1 flex-col justify-between rounded-b-md border-x border-b border-white/10 bg-gradient-to-b from-[#111116] to-[#0A0A0D] p-3.5">
            <div className="space-y-1">
              <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                {project.categoryLabel}
              </p>
              <p className="truncate text-sm font-semibold tracking-tight text-zinc-100">
                {project.name}
              </p>
            </div>

            {/* Subtle wireframe bars suggesting interface structure */}
            <div className="space-y-1.5 pt-2">
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-6 rounded bg-white/[0.04] border border-white/[0.05]" />
                <div className="h-6 rounded bg-white/[0.04] border border-white/[0.05]" />
                <div className="h-6 rounded bg-white/[0.04] border border-white/[0.05]" />
              </div>
              <div className="h-1.5 w-2/3 rounded-full bg-white/[0.06]" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
