import React, { useState } from 'react';
import { ChevronDown, HelpCircle, CheckCircle2 } from 'lucide-react';
import { CORE_FAQ_SUMMARY } from '../data/projectData';

export const SummaryFaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white relative border-t border-[#E5E1D8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-2 block">
            RESUMEN DE CLARIDAD & COMPRENSIÓN
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#1A1A1A] tracking-tight">
            Las 8 Preguntas Esenciales del Proyecto
          </h2>
          <p className="text-xs sm:text-sm text-[#525252] mt-3 max-w-xl mx-auto font-light">
            Todo lo que necesitas comprender en un solo vistazo para conocer a fondo la visión.
          </p>
        </div>

        <div className="space-y-3">
          {CORE_FAQ_SUMMARY.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-[#E5E1D8] bg-[#FDFCFB] overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif font-semibold text-[#1A1A1A] hover:text-[#B91C1C] transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8C8C8C] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B91C1C]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#525252] font-light leading-relaxed border-t border-[#E5E1D8] bg-white">
                    <p className="pt-2">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
