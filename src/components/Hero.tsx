import React from 'react';
import { ArrowDown, Play, Sparkles, MapPin, Eye } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface HeroProps {
  onOpenParticipationModal: () => void;
  onOpenMediaModal: (type: 'render' | 'video', initialIndex?: number) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenParticipationModal,
  onOpenMediaModal,
}) => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-28 pb-16 overflow-hidden bg-[#FDFCFB]">
      {/* Background subtle atmospheric elements */}
      <div className="absolute inset-0 bg-grid-warm opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#FDF2F2] blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Header Badges */}
        <div className="flex flex-wrap items-center gap-3 justify-center mb-6">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.2em] font-bold bg-[#FDF2F2] text-[#B91C1C] border border-[#E5E1D8]">
            <Sparkles className="w-3 h-3 text-[#B91C1C]" />
            <span className="uppercase">LA ALIANZA • SEDE LOMAS</span>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.2em] font-semibold bg-white text-[#737373] border border-[#E5E1D8]">
            <MapPin className="w-3 h-3 text-[#8C8C8C]" />
            <span className="uppercase">Popayán, Colombia</span>
          </span>
        </div>

        {/* Main Headings */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h2 className="text-[11px] sm:text-xs font-bold tracking-[0.3em] uppercase text-[#B91C1C] mb-3">
            Proyecto Arquitectónico y Espiritual
          </h2>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#1A1A1A] tracking-tight leading-[0.98] mb-6">
            Una casa para <span className="text-[#B91C1C] italic font-normal">formar</span> discípulos.
          </h1>
          <p className="text-lg sm:text-2xl font-serif italic text-[#525252] font-normal max-w-3xl mx-auto mb-5 leading-snug">
            "{PROJECT_INFO.mainQuote}"
          </p>
          <p className="text-sm sm:text-base text-[#737373] font-light max-w-2xl mx-auto leading-relaxed">
            {PROJECT_INFO.subQuote} La casa no es el propósito, es la herramienta.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            id="hero-know-vision-btn"
            href="#que-es"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            <span>CONOCE LA VISIÓN</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#8C8C8C]" />
          </a>

          <button
            id="hero-participate-btn"
            onClick={onOpenParticipationModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#B91C1C] hover:bg-black text-white text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            <span>QUIERO SER PARTE</span>
          </button>

          <button
            id="hero-watch-video-btn"
            onClick={() => onOpenMediaModal('video')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F3F1ED] text-[#1A1A1A] border border-[#E5E1D8] text-[11px] font-bold uppercase tracking-widest transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-[#B91C1C] fill-[#B91C1C]" />
            <span>Ver video del proyecto</span>
          </button>
        </div>

        {/* Hero Visual Showcase / Photographic & Architectural Preview */}
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-[#E5E1D8] bg-[#1A1A1A] group">
          {/* Main Visual: Terrain & Location Photo */}
          <div className="relative aspect-16/9 sm:aspect-21/9 overflow-hidden bg-stone-950">
            <img
              src={PROJECT_INFO.media.sitePhotoDirectUrl}
              alt="Lote y ubicación de Casa de Discípulos - La Alianza Sede Lomas, Popayán"
              className="w-full h-full object-cover object-center opacity-85 group-hover:scale-102 transition-transform duration-700"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Fallback to alternative Google Drive thumbnail format or high-res photo if direct lh3 is blocked
                const target = e.currentTarget;
                if (!target.src.includes('thumbnail')) {
                  target.src = `https://drive.google.com/thumbnail?id=${PROJECT_INFO.media.sitePhotoDriveId}&sz=w1600`;
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Floating Info Tag in Hero */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
              <span className="bg-black/60 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-white/20 font-bold">
                TERRENO • ~200 m² EN LOMAS, POPAYÁN
              </span>
              <span className="bg-[#B91C1C]/80 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full border border-red-300/30 font-bold">
                FOTOGRAFÍA DEL LUGAR
              </span>
            </div>

            {/* Bottom Overlay Info */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div className="text-white max-w-xl">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#B91C1C] bg-white/90 px-2 py-0.5 rounded font-bold mb-1.5 inline-block">
                  Ubicación & Terreno
                </p>
                <h3 className="text-xl sm:text-3xl font-serif font-normal text-white leading-tight">
                  El lugar donde sembraremos la visión
                </h3>
                <p className="text-xs sm:text-sm text-[#A3A3A3] font-light mt-1 hidden sm:block">
                  Espacio destinado para auditorio comunitario, salones modulares de formación y discipulado.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenMediaModal('render', 0)}
                  className="px-5 py-2.5 rounded-full bg-white hover:bg-[#FDF2F2] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#B91C1C]" />
                  <span>Ver Renders</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Key Pillars Under Hero */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-8">
          <div className="p-6 rounded-2xl bg-white border border-[#E5E1D8]">
            <span className="text-[10px] font-bold text-[#B91C1C] uppercase tracking-[0.2em] block mb-1.5">
              01 • La Premisa
            </span>
            <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
              La Casa no es el fin en sí mismo. Es el instrumento para cumplir la Gran Comisión.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5E1D8]">
            <span className="text-[10px] font-bold text-[#B91C1C] uppercase tracking-[0.2em] block mb-1.5">
              02 • El Horizonte
            </span>
            <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
              Un plan ordenado a 24 meses (2026 - 2028) para caminar con solidez y transparencia.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5E1D8]">
            <span className="text-[10px] font-bold text-[#B91C1C] uppercase tracking-[0.2em] block mb-1.5">
              03 • La Comunidad
            </span>
            <p className="text-xs sm:text-sm text-[#525252] leading-relaxed">
              Construir desde la generosidad voluntaria y cuidar que las personas sean siempre la prioridad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
