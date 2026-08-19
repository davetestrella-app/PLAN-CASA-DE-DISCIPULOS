import React from 'react';
import { Target, Users, ShieldCheck, Heart } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export const GoalSection: React.FC = () => {
  return (
    <section id="meta" className="py-24 bg-[#FDFCFB] relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 05 • LA META FINANCIERA
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "Una visión grande se construye entre muchos."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
        </div>

        {/* Big Financial Highlight Card - Sleek Contrast Box */}
        <div className="max-w-4xl mx-auto bg-[#1A1A1A] rounded-3xl p-8 sm:p-14 border border-[#E5E1D8] text-center relative overflow-hidden text-white">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[10px] uppercase tracking-widest font-bold text-[#E5E1D8] mb-6">
            <Target className="w-3.5 h-3.5 text-[#B91C1C]" />
            <span>PRESUPUESTO ORIENTATIVO • PRIMERA ETAPA</span>
          </div>

          {/* Big Amount */}
          <div className="mb-4">
            <span className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-white tracking-tight block">
              {PROJECT_INFO.targetAmountRange}
            </span>
            <span className="text-xs uppercase tracking-widest text-[#A3A3A3] mt-2 block font-mono">
              Millones COP (Est. 1ra Etapa)
            </span>
          </div>

          {/* Core Clarification */}
          <p className="text-sm sm:text-base text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed mb-8 font-light">
            Esta es una meta financiera orientativa para la primera etapa que visualizamos. El presupuesto definitivo será establecido después de contar con diseño arquitectónico, estudios, permisos y cotizaciones.
          </p>

          {/* Core Principle Banner */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
            <p className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#B91C1C] font-bold mb-2">
              PRINCIPIO DE PARTICIPACIÓN COLECTIVA
            </p>
            <h3 className="text-base sm:text-lg font-serif italic text-white leading-snug">
              "No es la meta de una persona, es una visión en la que muchos pueden participar."
            </h3>
          </div>

          {/* 3 Pillars of Confidence */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 pt-8 border-t border-white/10 text-left">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Sin Deuda Asfixiante</span>
                <span className="text-xs text-[#8C8C8C] leading-relaxed">Avanzamos paso a paso según la provisión y el acuerdo comunitario.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Esfuerzo Compartido</span>
                <span className="text-xs text-[#8C8C8C] leading-relaxed">Múltiples canales y aliados sumando juntos desde diferentes posibilidades.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Heart className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-white block">Generosidad Libre</span>
                <span className="text-xs text-[#8C8C8C] leading-relaxed">Cada semilla cuenta con igual valor y honor ante Dios.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
