import React from 'react';
import {
  Check,
  FolderKanban,
  Github,
  HelpCircle,
  Instagram,
  LayoutGrid,
  MessageCircle,
} from 'lucide-react';
import { SOCIAL_LINKS, buildWaUrl } from '../data/projects.js';

const NAV_TABS = [
  { id: 'projects', label: 'Projetos', mobileLabel: 'Projetos', icon: FolderKanban },
  { id: 'plans', label: 'Tipos de Sites', mobileLabel: 'Planos', icon: LayoutGrid },
  { id: 'faq', label: 'Dúvidas', mobileLabel: 'Dúvidas', icon: HelpCircle },
];

const HIGHLIGHTS = [
  'Site 100% seu',
  'Zero comissão por venda',
  'Manutenção opcional',
];

export default function Sidebar({ activeTab, onChangeTab }) {
  const base = import.meta.env.BASE_URL || '/';
  const avatarSrc = `${base}perfil.jpg`;
  const waHref = buildWaUrl();

  return (
    <>
      {/* ==================== DESKTOP FIXED SIDEBAR (lg+) ==================== */}
      <aside className="hidden lg:flex lg:h-screen lg:w-[320px] xl:w-[340px] lg:shrink-0 lg:flex-col lg:justify-between border-r border-white/10 bg-[#111114] p-6">
        <div className="space-y-6">
          {/* Profile */}
          <div className="flex items-center gap-3.5">
            <img
              src={avatarSrc}
              alt="Victor Hugo — Torugo Dev"
              className="h-12 w-12 shrink-0 rounded-full border border-white/15 object-cover object-[center_35%]"
            />
            <div className="min-w-0">
              <h1 className="truncate text-base font-semibold tracking-tight text-zinc-50">
                Torugo Dev
              </h1>
              <p className="truncate text-xs text-zinc-400">
                Victor Hugo · Full-Stack &amp; E-commerce
              </p>
            </div>
          </div>

          {/* Short headline (max 2 lines) */}
          <p className="text-sm leading-snug text-zinc-300">
            Sites, lojas virtuais e sistemas sob medida para vender todos os dias.
          </p>

          {/* 3 ultra-short differentials in a plain list (zero false-button badges) */}
          <ul className="space-y-2 border-y border-white/10 py-4">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-xs text-zinc-300">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Navigation Tabs */}
          <nav aria-label="Navegação principal" role="tablist" className="space-y-1">
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChangeTab(tab.id)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-inset ring-emerald-500/25'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Primary WhatsApp CTA + discrete social links */}
        <div className="space-y-3 border-t border-white/10 pt-5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Falar no WhatsApp</span>
          </a>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-zinc-500">© 2026 Torugo Dev</span>
            <div className="flex items-center gap-1.5">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* ==================== MOBILE COMPACT HEADER + FIXED TABS (< lg) ==================== */}
      <div className="sticky top-0 z-30 border-b border-white/10 bg-[#111114]/95 backdrop-blur-md lg:hidden">
        <header className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={avatarSrc}
              alt="Victor Hugo — Torugo Dev"
              className="h-9 w-9 shrink-0 rounded-full border border-white/15 object-cover object-[center_35%]"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight text-zinc-50">
                Torugo Dev
              </p>
              <p className="truncate text-[11px] text-zinc-400">
                Sites, lojas e sistemas · 100% seu
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </header>

        <nav
          aria-label="Navegação principal mobile"
          role="tablist"
          className="grid grid-cols-3 border-t border-white/10"
        >
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeTab(tab.id)}
                className={`flex cursor-pointer items-center justify-center gap-1.5 border-b-2 py-2.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-emerald-400 text-emerald-400'
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.mobileLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
