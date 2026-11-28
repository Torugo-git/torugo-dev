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
        <h2 className="heading-lux">Dúvidas Frequentes</h2>
        <p className="mt-0.5 text-xs text-titanium">
          Respostas diretas sobre propriedade do site, mensalidade e funcionamento.
        </p>
      </div>

      {/* Accordion list — closed by default */}
      <div className="card-lux divide-y divide-white/[0.07] overflow-hidden">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleItem(item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-300 hover:bg-white/[0.02]"
              >
                <span className="text-sm font-medium text-ivory">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-gold' : 'text-titanium'
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-xs leading-relaxed text-titanium">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Compact direct help prompt */}
      <div className="card-lux flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-ivory">
            Ainda ficou com alguma dúvida?
          </p>
          <p className="text-xs text-titanium">
            Conte sobre o seu negócio e receba uma orientação direta.
          </p>
        </div>
        <a
          href={buildProjectQuoteUrl(
            'Gostaria de entender qual modelo de site é melhor para o meu negócio'
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold whitespace-nowrap px-4 py-2 text-xs"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Falar com Victor Hugo</span>
        </a>
      </div>
    </section>
  );
}
