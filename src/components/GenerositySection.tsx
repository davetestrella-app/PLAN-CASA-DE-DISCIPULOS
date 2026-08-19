import React from 'react';
import { ShieldCheck, HeartHandshake, Smile, Sparkles } from 'lucide-react';

export const GenerositySection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative border-t border-[#E5E1D8]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 11 • NUESTRO COMPROMISO ÉTICO Y ESPIRITUAL
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "Queremos construir desde la generosidad, no desde la presión."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
        </div>

        {/* 4 Pledges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          <div className="p-7 rounded-2xl bg-[#FDFCFB] border border-[#E5E1D8] flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E5E1D8] flex items-center justify-center shrink-0 text-[#B91C1C]">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-[#1A1A1A] mb-1">
                Sin manipulación emocional
              </h4>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-light">
                No queremos manipular ni forzar a nadie para dar. La generosidad bíblica brota de un corazón agradecido y voluntario.
              </p>
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-[#FDFCFB] border border-[#E5E1D8] flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E5E1D8] flex items-center justify-center shrink-0 text-[#B91C1C]">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-[#1A1A1A] mb-1">
                Mismo valor y dignidad para todos
              </h4>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-light">
                No queremos que una persona sienta que vale más porque puede aportar más. En el Reino, cada vida es invaluable.
              </p>
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-[#FDFCFB] border border-[#E5E1D8] flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E5E1D8] flex items-center justify-center shrink-0 text-[#B91C1C]">
              <Smile className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-[#1A1A1A] mb-1">
                Cuidado de la economía familiar
              </h4>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-light">
                No queremos que la construcción sea una carga pesada o angustiante para las familias de nuestra comunidad.
              </p>
            </div>
          </div>

          <div className="p-7 rounded-2xl bg-[#FDFCFB] border border-[#E5E1D8] flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E5E1D8] flex items-center justify-center shrink-0 text-[#B91C1C]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-[#1A1A1A] mb-1">
                Libertad y convicción personal
              </h4>
              <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-light">
                Queremos que cada persona pueda participar libremente, de acuerdo con sus posibilidades, convicciones y fe.
              </p>
            </div>
          </div>
        </div>

        {/* Featured Triple Affirmation */}
        <div className="text-center bg-[#FDF2F2] rounded-3xl p-10 border border-[#E5E1D8]">
          <div className="space-y-2 text-2xl sm:text-3xl lg:text-4xl font-serif text-[#1A1A1A]">
            <p className="text-[#525252]">Cada aporte importa.</p>
            <p className="text-[#1A1A1A]">Cada persona importa.</p>
            <p className="text-[#B91C1C] italic font-normal">Cada discípulo importa.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
