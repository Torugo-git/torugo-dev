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
        <h2 className="heading-lux">Tipos de Sites &amp; Sistemas</h2>
        <p className="mt-0.5 text-xs text-titanium">
          Escolha o formato sob medida para o momento do seu negócio.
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
              className="card-lux flex flex-col justify-between p-5 hover:bg-elevated"
            >
              <div>
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-gold/25 bg-obsidian text-gold">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-[15px] font-semibold tracking-tight text-ivory">
                  {plan.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-titanium">
                  {plan.description}
                </p>
              </div>

              <div className="mt-4 pt-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-gold transition-colors duration-300 hover:text-gold-light"
                >
                  <span>Solicitar Orçamento</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact horizontal comparison: Pagamento Único vs Manutenção Mensal Opcional */}
      <div className="card-lux p-5">
        <div className="mb-4">
          <p className="label-lux">Modelo de Contratação</p>
          <h3 className="mt-1 font-serif text-xl font-medium tracking-wide text-ivory">
            Como funciona após a entrega
          </h3>
          <p className="mt-0.5 text-xs text-titanium">
            Sem aluguel obrigatório. Você decide se prefere autonomia total ou acompanhamento contínuo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PAYMENT_MODELS.map((model) => (
            <div
              key={model.id}
              className="rounded-lg border border-white/[0.07] bg-obsidian p-4 transition-colors duration-300 hover:border-gold/30"
            >
              <p className="text-sm font-semibold text-ivory">{model.title}</p>
              <p className="mt-0.5 text-xs text-titanium">{model.subtitle}</p>
              <ul className="mt-3 space-y-2 border-t border-white/[0.07] pt-3">
                {model.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs text-bone/90"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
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
