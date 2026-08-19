import React from 'react';
import { FOUR_SEASONS } from '../data/projectData';

export const SeasonsSection: React.FC = () => {
  return (
    <section id="temporadas" className="py-24 bg-white relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 09 • RITMOS SALUDABLES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            Las 4 Temporadas
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            "El proyecto tendrá temporadas para que la construcción no se convierta en el centro permanente de nuestra vida comunitaria."
          </p>
        </div>

        {/* 4 Seasons Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {FOUR_SEASONS.map((season) => (
            <div
              key={season.id}
              className="rounded-2xl p-7 border border-[#E5E1D8] bg-[#FDFCFB] hover:border-[#1A1A1A] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="text-3xl mb-4">{season.emoji}</div>

                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-serif font-bold text-[#1A1A1A] tracking-tight">
                    {season.name}
                  </h3>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F3F1ED] text-[#525252]">
                    {season.focus}
                  </span>
                </div>

                <p className="text-sm font-serif italic text-[#B91C1C] mb-4">
                  "{season.question}"
                </p>

                <p className="text-xs text-[#525252] leading-relaxed font-light">
                  {season.purpose}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5E1D8] text-[10px] uppercase tracking-widest font-semibold text-[#8C8C8C] flex items-center justify-between">
                <span>Ritmo Comunitario</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom takeaway */}
        <div className="mt-12 text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm text-[#737373] font-light">
            Alternar estas temporadas asegura descanso, vitalidad ministerial, cuidado pastoral y enfoque continuo en la misión de Jesús.
          </p>
        </div>
      </div>
    </section>
  );
};
