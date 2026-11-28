import React, { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq.js';
import { buildProjectQuoteUrl } from '../data/projects.js';

export default function FaqTab() {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-label="Dúvidas frequentes" className="max-w-3xl space-y-5">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-zinc-50">
          Dúvidas Frequentes
        </h2>
        <p className="text-xs text-zinc-400">
          Respostas diretas sobre propriedade do site, mensalidade e funcionamento.
        </p>
      </div>

      {/* Accordion list — closed by default */}
      <div className="divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-[#111114]">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.03]"
              >
                <span className="text-sm font-medium text-zinc-100">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-emerald-400' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-xs leading-relaxed text-zinc-400">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Compact direct help prompt */}
      <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#111114] p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-zinc-100">
            Ainda ficou com alguma dúvida?
          </p>
          <p className="text-xs text-zinc-400">
            Me conte o que você vende e eu indico o formato mais simples.
          </p>
        </div>
        <a
          href={buildProjectQuoteUrl(
            'Gostaria de entender qual modelo de site é melhor para o meu negócio'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Tirar dúvida no WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
