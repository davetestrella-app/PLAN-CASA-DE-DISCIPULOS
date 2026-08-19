import React from 'react';
import { CheckCircle, Calendar, ArrowRight, Flag } from 'lucide-react';
import { TIMELINE_PHASES } from '../data/projectData';

export const TimelineSection: React.FC = () => {
  return (
    <section id="vision" className="py-24 bg-white relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="flex justify-between items-end border-b border-[#E5E1D8] pb-2 mb-8 max-w-sm mx-auto">
            <h4 className="text-[11px] font-bold uppercase tracking-widest text-[#B91C1C]">Cronograma 24 meses</h4>
            <span className="text-[10px] font-mono text-[#8C8C8C]">2026—2028</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 04 • LA VISIÓN A 24 MESES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "Tenemos una visión para los próximos dos años."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            Un plan estructurado, responsable y progresivo que nos permite avanzar con orden espiritual, técnico y financiero.
          </p>
        </div>

        {/* Timeline Visual Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto relative">
          {TIMELINE_PHASES.map((phase, index) => (
            <div
              key={phase.year}
              className={`rounded-2xl p-7 border transition-all flex flex-col justify-between relative ${
                phase.isCurrent
                  ? 'bg-[#FDF2F2] border-[#B91C1C]'
                  : 'bg-[#FDFCFB] border-[#E5E1D8] hover:border-[#1A1A1A]'
              }`}
            >
              {/* Year Badge */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className={`text-3xl sm:text-4xl font-serif font-black tracking-tight ${
                      phase.isCurrent ? 'text-[#B91C1C]' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {phase.year}
                  </span>

                  {phase.isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-[#B91C1C] text-white">
                      <Flag className="w-3 h-3" />
                      <span>FASE ACTUAL</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono font-bold text-[#8C8C8C]">
                      FASE 0{index + 1}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] mb-2">
                  {phase.theme}
                </h3>
                <p className="text-xs text-[#737373] mb-6 leading-relaxed">
                  {phase.description}
                </p>

                {/* Milestones list */}
                <div className="space-y-3 pt-2">
                  {phase.milestones.map((milestone, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <div className="mt-1 shrink-0">
                        {phase.isCurrent ? (
                          <div className="w-3.5 h-3.5 rounded-full bg-[#B91C1C] flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-white" />
                          </div>
                        ) : (
                          <div className="w-3.5 h-3.5 rounded-full bg-[#E5E1D8] flex items-center justify-center">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#8C8C8C]" />
                          </div>
                        )}
                      </div>
                      <span className="text-xs sm:text-sm text-[#525252] leading-relaxed">
                        {milestone}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#E5E1D8] flex items-center justify-between text-[10px] uppercase tracking-widest font-semibold text-[#8C8C8C]">
                <span>Horizonte</span>
                <span>0{index + 1} / 03</span>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline Bottom Note */}
        <div className="mt-12 text-center max-w-2xl mx-auto">
          <p className="text-xs text-[#8C8C8C] italic">
            * Cada etapa se ejecutará conforme a la dirección pastoral, la consecución responsable de los recursos y la aprobación de los estudios técnicos.
          </p>
        </div>
      </div>
    </section>
  );
};
