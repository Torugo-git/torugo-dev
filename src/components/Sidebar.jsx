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
      <aside className="surface-lux relative hidden overflow-hidden border-r border-white/[0.07] p-6 lg:flex lg:h-screen lg:w-[320px] lg:shrink-0 lg:flex-col lg:justify-between xl:w-[340px]">
        {/* Subtle studio light at top of sidebar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-48 w-64 -translate-x-1/2 rounded-full bg-[#C8A96E]/[0.04] blur-3xl"
        />

        <div className="relative z-10 space-y-6">
          {/* Profile */}
          <div className="flex items-center gap-3.5">
            <img
              src={avatarSrc}
              alt="Victor Hugo — Torugo Dev"
              className="h-12 w-12 shrink-0 rounded-full border border-gold/30 object-cover object-[center_35%] shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
            />
            <div className="min-w-0">
              <h1 className="truncate font-serif text-2xl font-semibold leading-none tracking-[0.02em] text-ivory">
                Torugo Dev
              </h1>
              <p className="mt-1 truncate text-xs text-titanium">
                Victor Hugo · Engenharia Digital
              </p>
            </div>
          </div>

          {/* Short headline (max 2 lines) */}
          <p className="text-sm leading-relaxed text-bone/90">
            Sites, lojas virtuais e sistemas sob medida para vender todos os dias.
          </p>

          {/* 3 ultra-short differentials in a plain list */}
          <ul className="space-y-2.5 border-y border-white/[0.07] py-4">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-xs text-bone/85">
                <Check className="h-3.5 w-3.5 shrink-0 text-gold" />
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
                  className={`relative flex w-full cursor-pointer items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-[#C8A96E]/[0.08] text-ivory'
                      : 'text-titanium hover:bg-white/[0.03] hover:text-bone'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-2 left-0 w-[2px] rounded-full bg-gold"
                    />
                  )}
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive ? 'text-gold' : 'text-titanium'
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Primary Champagne Gold CTA + discrete social links */}
        <div className="relative z-10 space-y-3 border-t border-white/[0.07] pt-5">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold w-full px-4 py-2.5 text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Solicitar Atendimento</span>
          </a>

          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-titanium/80">© 2026 Torugo Dev</span>
            <div className="flex items-center gap-1.5">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-titanium transition-colors duration-300 hover:bg-white/[0.04] hover:text-gold-soft"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-titanium transition-colors duration-300 hover:bg-white/[0.04] hover:text-gold-soft"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </aside>

      {/* ==================== MOBILE COMPACT HEADER + FIXED TABS (< lg) ==================== */}
      <div className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#101014]/95 backdrop-blur-md lg:hidden">
        <header className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={avatarSrc}
              alt="Victor Hugo — Torugo Dev"
              className="h-9 w-9 shrink-0 rounded-full border border-gold/30 object-cover object-[center_35%]"
            />
            <div className="min-w-0">
              <p className="truncate font-serif text-lg font-semibold leading-tight tracking-[0.02em] text-ivory">
                Torugo Dev
              </p>
              <p className="truncate text-[11px] text-titanium">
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
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-titanium transition-colors hover:bg-white/[0.04] hover:text-gold-soft"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-titanium transition-colors hover:bg-white/[0.04] hover:text-gold-soft"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-3 py-1.5 text-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Atendimento</span>
            </a>
          </div>
        </header>

        <nav
          aria-label="Navegação principal mobile"
          role="tablist"
          className="grid grid-cols-3 border-t border-white/[0.07]"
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
                className={`flex cursor-pointer items-center justify-center gap-1.5 border-b-2 py-2.5 text-xs font-medium transition-colors duration-300 ${
                  isActive
                    ? 'border-gold bg-[#C8A96E]/[0.06] text-ivory'
                    : 'border-transparent text-titanium hover:text-bone'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-gold' : 'text-titanium'}`} />
                <span>{tab.mobileLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
