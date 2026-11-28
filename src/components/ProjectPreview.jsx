import React, { useState } from 'react';
import { Globe } from 'lucide-react';

/**
 * 16:9 visual thumbnail for each project.
 * Loads public/previews/<id>.webp with a subtle hover zoom and bottom vignette.
 * Falls back to a clean browser-frame mockup if the image is unavailable.
 */
export default function ProjectPreview({ project }) {
  const [imgFailed, setImgFailed] = useState(false);
  const base = import.meta.env.BASE_URL || '/';
  const previewSrc = `${base}previews/${project.id}.webp`;

  return (
    <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.07] bg-obsidian">
      {!imgFailed ? (
        <>
          <img
            src={previewSrc}
            alt={`Prévia visual do projeto ${project.name}`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          {/* Subtle bottom vignette integrating the screenshot seamlessly into the dark card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#101014] via-[#101014]/35 to-transparent"
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col bg-[#0B0B0E] p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 rounded-t-md border border-white/[0.07] bg-[#141419] px-2.5 py-1.5">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded bg-obsidian px-2 py-0.5 text-[10px] font-mono text-titanium">
              <Globe className="h-2.5 w-2.5 shrink-0 text-gold/70" />
              <span className="truncate">{project.displayUrl}</span>
            </div>
          </div>

          {/* Minimal viewport canvas */}
          <div className="flex flex-1 flex-col justify-between rounded-b-md border-x border-b border-white/[0.07] bg-gradient-to-b from-[#121217] to-[#0A0A0D] p-3.5">
            <div className="space-y-1">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-gold/80">
                {project.categoryLabel}
              </p>
              <p className="truncate font-serif text-base font-medium tracking-wide text-ivory">
                {project.name}
              </p>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-6 rounded border border-white/[0.05] bg-white/[0.03]" />
                <div className="h-6 rounded border border-white/[0.05] bg-white/[0.03]" />
                <div className="h-6 rounded border border-white/[0.05] bg-white/[0.03]" />
              </div>
              <div className="h-1.5 w-2/3 rounded-full bg-gold/15" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
