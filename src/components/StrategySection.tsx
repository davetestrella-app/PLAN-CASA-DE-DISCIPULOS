import React from 'react';
import { Users, ShieldCheck, Building2, GraduationCap, Briefcase } from 'lucide-react';
import { FUNDING_CHANNELS } from '../data/projectData';

export const StrategySection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="w-4 h-4 text-[#B91C1C]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4 text-[#B91C1C]" />;
      case 'Building2':
        return <Building2 className="w-4 h-4 text-[#B91C1C]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-4 h-4 text-[#B91C1C]" />;
      case 'Briefcase':
        return <Briefcase className="w-4 h-4 text-[#B91C1C]" />;
      default:
        return <Users className="w-4 h-4 text-[#B91C1C]" />;
    }
  };

  return (
    <section id="estrategia" className="py-24 bg-white relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 06 • ¿CÓMO PENSAMOS LOGRARLO?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "No pondremos todo el peso sobre una sola persona."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            Hemos estructurado cinco fuentes complementarias para financiar el proyecto de manera diversificada, sostenible y comunitaria.
          </p>
        </div>

        {/* 5 Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {FUNDING_CHANNELS.map((channel, index) => (
            <div
              key={channel.id}
              className={`rounded-2xl p-7 border transition-all flex flex-col justify-between ${
                channel.highlight
                  ? 'bg-[#FDF2F2] border-[#B91C1C]'
                  : 'bg-[#FDFCFB] border-[#E5E1D8] hover:border-[#1A1A1A]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E5E1D8] flex items-center justify-center">
                    {getIcon(channel.iconName)}
                  </div>
                  {channel.highlight ? (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#B91C1C] bg-white border border-[#B91C1C]/20 px-2.5 py-1 rounded-full">
                      {channel.highlight}
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono font-bold text-[#8C8C8C]">
                      0{index + 1}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] mb-1">
                  {channel.title}
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-3">
                  {channel.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-[#525252] font-light leading-relaxed">
                  {channel.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E1D8] flex items-center justify-between text-[10px] uppercase tracking-widest font-semibold text-[#8C8C8C]">
                <span>Canal Estratégico</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Note */}
        <div className="mt-12 max-w-2xl mx-auto text-center">
          <p className="text-xs text-[#8C8C8C] bg-[#FDFCFB] border border-[#E5E1D8] rounded-xl px-6 py-3 italic">
            "Estas cifras son escenarios de planificación y podrán cambiar a medida que avance el proyecto."
          </p>
        </div>
      </div>
    </section>
  );
};
