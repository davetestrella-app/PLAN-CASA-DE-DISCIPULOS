import React from 'react';
import { Play, CheckCircle2, Heart, Users, Sparkles } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface WhySectionProps {
  onOpenMediaModal: (type: 'video') => void;
}

export const WhySection: React.FC<WhySectionProps> = ({ onOpenMediaModal }) => {
  return (
    <section id="por-que" className="py-24 bg-white relative overflow-hidden border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] block">
              SECCIÓN 02 • ¿POR QUÉ?
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] leading-[1.05] tracking-tight">
              "Porque creemos que una iglesia saludable no solamente reúne personas. <span className="italic text-[#B91C1C]">Forma discípulos.</span>"
            </h2>

            <div className="space-y-4 text-[#525252] text-sm sm:text-base leading-relaxed pt-2 font-light">
              <p className="border-l-2 border-[#B91C1C] pl-4 py-1 text-[#1A1A1A] font-medium">
                Queremos una comunidad donde las personas no solamente asistan a una reunión el domingo.
              </p>

              <p>
                Queremos personas que conozcan a Jesús, crezcan en Él, encuentren propósito, sirvan con alegría, discipulen a otros y sean enviadas a marcar una diferencia real.
              </p>

              <p>
                Por eso soñamos con un lugar diseñado con intención alrededor de esta misión: salas de encuentro, espacios de mentoría, auditorio de aprendizaje y áreas donde la comunidad florezca en relaciones auténticas.
              </p>
            </div>

            {/* Quote Banner */}
            <div className="bg-[#FDF2F2] border border-[#E5E1D8] rounded-2xl p-6 sm:p-7 my-4">
              <p className="text-lg sm:text-xl font-serif italic text-[#1A1A1A]">
                "El edificio será una herramienta. La misión serán los discípulos."
              </p>
            </div>

            {/* Key Outcomes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A]">De espectadores a discípulos activos</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A]">De reuniones pasivas a formación continua</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A]">Familias arraigadas en principios eternos</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium text-[#1A1A1A]">Impacto generacional en la ciudad</span>
              </div>
            </div>
          </div>

          {/* Right Visual Card / Video Preview */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden bg-[#1A1A1A] border border-[#E5E1D8] group">
              <div className="aspect-4/5 sm:aspect-square relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=80"
                  alt="Comunidad reunida en discipulado y amistad"
                  className="w-full h-full object-cover object-center opacity-80 group-hover:scale-103 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <button
                    onClick={() => onOpenMediaModal('video')}
                    className="w-16 h-16 rounded-full bg-[#B91C1C] hover:bg-black text-white flex items-center justify-center transition-all cursor-pointer mb-4"
                    aria-label="Reproducir video de visión"
                  >
                    <Play className="w-6 h-6 fill-white translate-x-0.5" />
                  </button>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5E1D8] font-bold mb-1">
                    VIDEO DEL PROYECTO
                  </span>
                  <h4 className="text-base font-serif font-bold text-white max-w-xs">
                    Conoce el corazón detrás de Casa de Discípulos
                  </h4>
                  <span className="text-[10px] text-[#A3A3A3] mt-2 bg-white/10 px-3 py-1 rounded-full uppercase tracking-wider">
                    Click para ver video
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
