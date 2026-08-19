import React from 'react';
import { MessageSquare, Heart, Sparkles, ArrowRight, Phone, Send } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface CallToActionSectionProps {
  onOpenParticipationModal: (initialAction?: string) => void;
}

export const CallToActionSection: React.FC<CallToActionSectionProps> = ({
  onOpenParticipationModal,
}) => {
  const handleOpenWhatsApp = (message: string) => {
    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${PROJECT_INFO.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contacto" className="py-24 bg-[#FDFCFB] relative overflow-hidden border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-[#E5E1D8] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Imagery & Context */}
            <div className="lg:col-span-5 relative bg-[#1A1A1A] min-h-[280px] lg:min-h-full flex flex-col justify-end p-8 text-white overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=80"
                alt="Comunidad orando y construyendo juntos"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

              <div className="relative z-10">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5E1D8] font-bold block mb-1">
                  LA ALIANZA SEDE LOMAS
                </span>
                <h4 className="text-xl font-serif text-white mb-2">
                  Popayán, Cauca
                </h4>
                <p className="text-xs text-[#A3A3A3] font-light leading-relaxed">
                  "Una casa para formar discípulos que hagan discípulos."
                </p>
              </div>
            </div>

            {/* Right Action Panel */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
                  SECCIÓN FINAL • CONSTRUYAMOS JUNTOS
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-4">
                  ¿Quieres ser parte?
                </h2>
                <p className="text-base font-medium text-[#1A1A1A] mb-2">
                  Esta visión apenas comienza.
                </p>
                <p className="text-xs sm:text-sm text-[#525252] font-light leading-relaxed mb-8">
                  Si quieres conocer más, participar, servir, aportar recursos, conectar personas o simplemente caminar con nosotros, queremos escucharte.
                </p>

                {/* 3 Main Direct Buttons */}
                <div className="space-y-3.5">
                  <button
                    id="cta-sumarme-btn"
                    onClick={() => onOpenParticipationModal('orar')}
                    className="w-full py-3.5 px-6 rounded-xl bg-[#B91C1C] hover:bg-black text-white font-medium text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-white" />
                      <span>QUIERO SUMARME</span>
                    </div>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    id="cta-conocer-btn"
                    onClick={() =>
                      handleOpenWhatsApp(
                        '¡Hola! Me gustaría conocer más detalles sobre el proyecto Casa de Discípulos de La Alianza Sede Lomas.'
                      )
                    }
                    className="w-full py-3.5 px-6 rounded-xl bg-[#1A1A1A] hover:bg-black text-white font-medium text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <MessageSquare className="w-4 h-4 text-[#A3A3A3]" />
                      <span>QUIERO CONOCER MÁS (WhatsApp)</span>
                    </div>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    id="cta-apoyar-btn"
                    onClick={() => onOpenParticipationModal('aportar')}
                    className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-[#F3F1ED] text-[#1A1A1A] border border-[#E5E1D8] font-medium text-xs sm:text-sm uppercase tracking-wider flex items-center justify-between transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3">
                      <Heart className="w-4 h-4 text-[#B91C1C]" />
                      <span>CONSTRUCTOR DE VISIÓN</span>
                    </div>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Ready for integrations note */}
              <div className="mt-8 pt-6 border-t border-[#E5E1D8] text-[10px] text-[#8C8C8C] flex flex-wrap items-center justify-between gap-2">
                <span>Canales preparados para WhatsApp, formulario o atención pastoral.</span>
                <span className="font-semibold text-[#1A1A1A]">La Alianza Sede Lomas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
