import React from 'react';
import { ArrowDown, Layers, Sparkles, Globe, Compass, BookOpen } from 'lucide-react';
import { VALUE_LADDER } from '../data/projectData';

export const ValueLadderSection: React.FC = () => {
  return (
    <section id="escalera" className="py-24 bg-[#FDFCFB] relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 07 • LA ESCALERA DE VALOR
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "La visión también puede multiplicarse."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            Casa de Discípulos no busca depender exclusivamente de donaciones o aportes internos. Diseñamos un ecosistema de formación con impacto global y autosostenibilidad.
          </p>
        </div>

        {/* Value Ladder Visual Flow */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-3">
            {VALUE_LADDER.map((step, index) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E1D8] hover:border-[#1A1A1A] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF2F2] border border-[#E5E1D8] flex items-center justify-center font-serif font-bold text-sm text-[#B91C1C] shrink-0">
                    0{step.step}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-base font-serif font-bold text-[#1A1A1A]">
                        {step.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FDF2F2] text-[#B91C1C] border border-[#B91C1C]/20">
                        {step.badge}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#525252] font-light">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="text-right sm:shrink-0 pl-14 sm:pl-0">
                  <span className="text-[10px] font-mono font-medium text-[#8C8C8C] uppercase tracking-wider block">
                    {step.scope}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Narrative Box */}
        <div className="mt-14 max-w-3xl mx-auto bg-white rounded-2xl p-8 border border-[#E5E1D8] text-center">
          <p className="text-base sm:text-lg text-[#1A1A1A] font-serif leading-relaxed mb-3">
            "Queremos desarrollar recursos de formación en discipulado que puedan servir a personas e iglesias en diferentes lugares del mundo."
          </p>
          <p className="text-xs sm:text-sm text-[#525252] font-light leading-relaxed">
            Los recursos y materiales generados por esta plataforma podrán contribuir a la sostenibilidad de la misión y del proyecto físico, multiplicando el fruto sin sobrecargar a la congregación.
          </p>
        </div>
      </div>
    </section>
  );
};
