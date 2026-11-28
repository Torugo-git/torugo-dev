import React from 'react';
import {
  ArrowRight,
  Check,
  CreditCard,
  Globe,
  Layers,
  ShoppingBag,
} from 'lucide-react';
import {
  PAYMENT_MODELS,
  SERVICE_PLANS,
  buildProjectQuoteUrl,
} from '../data/projects.js';

const ICON_MAP = {
  Globe,
  ShoppingBag,
  CreditCard,
  Layers,
};

export default function PlansTab() {
  return (
    <section aria-label="Tipos de sites e modelos de contratação" className="space-y-5">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-zinc-50">
          Tipos de Sites &amp; Sistemas
        </h2>
        <p className="text-xs text-zinc-400">
          Escolha o formato ideal para o momento do seu negócio.
        </p>
      </div>

      {/* 2x2 grid of the 4 formats */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SERVICE_PLANS.map((plan) => {
          const Icon = ICON_MAP[plan.icon] || Globe;
          const waHref = buildProjectQuoteUrl(plan.quoteTopic);

          return (
            <div
              key={plan.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-5 transition-colors hover:border-white/20"
            >
              <div>
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#09090B] text-zinc-200">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-zinc-50">
                  {plan.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {plan.description}
                </p>
              </div>

              <div className="mt-4 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <span>Cotar no WhatsApp</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact horizontal comparison: Pagamento Único vs Manutenção Mensal Opcional */}
      <div className="rounded-xl border border-white/10 bg-[#111114] p-5">
        <div className="mb-4">
          <h3 className="text-sm font-semibold tracking-tight text-zinc-50">
            Como funciona depois da entrega?
          </h3>
          <p className="text-xs text-zinc-400">
            Sem aluguel obrigatório. Você decide se prefere cuidar sozinho ou delegar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PAYMENT_MODELS.map((model) => (
            <div
              key={model.id}
              className="rounded-lg border border-white/10 bg-[#09090B] p-4"
            >
              <p className="text-sm font-semibold text-zinc-50">{model.title}</p>
              <p className="mt-0.5 text-xs text-zinc-400">{model.subtitle}</p>
              <ul className="mt-3 space-y-2 border-t border-white/10 pt-3">
                {model.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs text-zinc-300"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
