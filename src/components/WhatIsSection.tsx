import React from 'react';
import { BookOpen, HeartHandshake, Sparkles, Compass } from 'lucide-react';
import { FOUR_CONCEPTS } from '../data/projectData';

export const WhatIsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-[#B91C1C]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#B91C1C]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#B91C1C]" />;
      case 'Compass':
        return <Compass className="w-5 h-5 text-[#B91C1C]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#B91C1C]" />;
    }
  };

  return (
    <section id="que-es" className="py-24 bg-[#FDFCFB] relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 01 • ¿QUÉ ES CASA DE DISCÍPULOS?
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "No estamos construyendo solamente un edificio."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            Casa de Discípulos es una visión de <strong className="text-[#1A1A1A] font-semibold">La Alianza Sede Lomas</strong> para crear un espacio dedicado a formar personas, levantar discipuladores, capacitar líderes y enviar discípulos a transformar sus familias, comunidades y generaciones.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {FOUR_CONCEPTS.map((concept, index) => (
            <div
              key={concept.id}
              className="bg-white rounded-2xl p-6 border border-[#E5E1D8] shadow-none hover:border-[#B91C1C] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-9 h-9 rounded-xl bg-[#FDF2F2] border border-[#E5E1D8] flex items-center justify-center group-hover:bg-[#B91C1C] group-hover:text-white transition-colors">
                    <span className="group-hover:brightness-0 group-hover:invert transition-all">
                      {getIcon(concept.iconName)}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold text-[#8C8C8C]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] mb-1 group-hover:text-[#B91C1C] transition-colors">
                  {concept.title}
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-2.5">
                  {concept.subtitle}
                </p>
                <p className="text-xs text-[#737373] leading-relaxed">
                  {concept.description}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-[#E5E1D8] flex items-center justify-between text-[10px] uppercase tracking-wider text-[#8C8C8C] font-semibold">
                <span>Pilar Fundamental</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
              </div>
            </div>
          ))}
        </div>

        {/* Core Highlight Box */}
        <div className="mt-14 max-w-4xl mx-auto bg-[#1A1A1A] text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden border border-[#E5E1D8]">
          <div className="relative z-10">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block font-bold">
              LA IDEA CENTRAL
            </span>
            <p className="text-xl sm:text-3xl font-serif font-normal leading-snug mb-3">
              "La Casa no es el propósito. Es una herramienta para cumplir la misión."
            </p>
            <p className="text-xs sm:text-sm text-[#A3A3A3] max-w-xl mx-auto font-light leading-relaxed">
              La misión suprema e inmutable: <strong className="text-white">FORMAR DISCÍPULOS QUE HAGAN DISCÍPULOS.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
