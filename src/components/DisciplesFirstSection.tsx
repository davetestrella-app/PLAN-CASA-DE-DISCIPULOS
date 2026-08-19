import React from 'react';
import { ArrowRight, UserCheck, Users, Repeat, Sparkles, Heart } from 'lucide-react';

export const DisciplesFirstSection: React.FC = () => {
  const steps = [
    { title: 'DISCÍPULOS', desc: 'Vidas transformadas por Jesús', icon: UserCheck },
    { title: 'DISCIPULADORES', desc: 'Creyentes que invierten en otros', icon: Heart },
    { title: 'MULTIPLICACIÓN', desc: 'Familias e iglesias impactadas', icon: Repeat },
    { title: 'CASA AL SERVICIO', desc: 'Infraestructura para la Gran Comisión', icon: Sparkles },
  ];

  return (
    <section id="discipulos" className="py-24 bg-[#1A1A1A] text-white relative overflow-hidden border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 08 • EL PRINCIPIO INNEGOCIABLE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white tracking-tight leading-tight mb-6">
            "Si construimos una casa pero no formamos discípulos, <span className="italic text-[#B91C1C]">habremos perdido el rumbo.</span>"
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-8" />
          <p className="text-base sm:text-lg text-[#A3A3A3] font-light leading-relaxed max-w-3xl mx-auto">
            Durante estos 24 meses no queremos que nuestra comunidad viva obsesionada con conseguir dinero.
          </p>
        </div>

        {/* 4 Step Process Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mb-16">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 relative flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-4 text-[#B91C1C]">
                    <Icon className="w-4 h-4 text-[#B91C1C]" />
                  </div>
                  <span className="text-[10px] font-mono text-[#8C8C8C] block mb-1">
                    PASO 0{index + 1}
                  </span>
                  <h3 className="text-sm font-serif font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A3A3A3] font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-6 h-6 rounded-full bg-[#1A1A1A] border border-white/20 flex items-center justify-center text-[#A3A3A3]">
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Key Pastoral Commitment Box */}
        <div className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 text-center">
          <p className="text-sm sm:text-base text-[#D4D4D4] leading-relaxed mb-6 font-light">
            "Queremos seguir evangelizando, discipulando, formando familias, sirviendo a nuestra comunidad y levantando nuevos líderes en cada etapa."
          </p>
          <div className="inline-block border-t border-b border-[#B91C1C]/40 py-3 px-6">
            <span className="text-lg sm:text-xl font-serif italic text-white tracking-wide">
              "Construiremos la Casa sin dejar de construir personas."
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
