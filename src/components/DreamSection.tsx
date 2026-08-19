import React, { useState } from 'react';
import { Layers, Maximize2, Sparkles, AlertCircle, Eye, Building } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface DreamSectionProps {
  onOpenMediaModal: (type: 'render', index?: number) => void;
}

export const DreamSection: React.FC<DreamSectionProps> = ({ onOpenMediaModal }) => {
  const [activeTab, setActiveTab] = useState<'concepto' | 'distribucion'>('concepto');

  return (
    <section id="el-sueno" className="py-24 bg-[#FDFCFB] relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 03 • EL SUEÑO
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            El Concepto Arquitectónico y Espacial
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            Una edificación funcional, sobria y luminosa, diseñada para maximizar cada metro cuadrado en favor de la formación, la comunión y el discipulado.
          </p>
        </div>

        {/* Big Architectural Render Showcase Banner */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#E5E1D8]">
            <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-[#1A1A1A] group">
              {/* Drive Image Render fallback & showcase */}
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
                alt="Concepto de Render Arquitectónico Casa de Discípulos"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700 opacity-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

              {/* Render Badge and Action Button */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-bold tracking-widest uppercase border border-white/20">
                  ESPACIO PREPARADO PARA RENDER OFICIAL
                </span>

                <button
                  onClick={() => onOpenMediaModal('render', 0)}
                  className="px-4 py-2 rounded-full bg-white hover:bg-[#FDF2F2] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#B91C1C]" />
                  <span>Ver Renders</span>
                </button>
              </div>

              {/* Bottom Info inside Render Box */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5E1D8] font-bold block mb-1">
                    UBICACIÓN DEL PROYECTO
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-white">
                    Lomas • Popayán, Cauca
                  </h3>
                  <p className="text-xs text-[#A3A3A3] max-w-md mt-1 font-light">
                    Lote propio de ~200 m² destinado para la construcción de la primera etapa.
                  </p>
                </div>
              </div>
            </div>

            {/* Disclaimer Bar */}
            <div className="mt-4 px-4 py-3 rounded-xl bg-[#F3F1ED] border border-[#E5E1D8] flex items-start sm:items-center gap-3">
              <AlertCircle className="w-4 h-4 text-[#B91C1C] shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-xs text-[#525252] leading-relaxed">
                <strong className="text-[#1A1A1A]">Nota Importante:</strong> Concepto preliminar. El diseño definitivo, acabados y especificaciones finales dependerán de los estudios técnicos de ingeniería, presupuesto aprobado y licencias urbanísticas.
              </p>
            </div>
          </div>
        </div>

        {/* Spatial Breakdown Details (Levels and Dimensions) */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Terreno */}
          <div className="bg-white rounded-2xl p-7 border border-[#E5E1D8] flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#FDF2F2] border border-[#E5E1D8] flex items-center justify-center text-[#B91C1C] mb-5">
                <Maximize2 className="w-4 h-4 text-[#B91C1C]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C8C8C] block mb-1">
                EL TERRENO
              </span>
              <h4 className="text-2xl font-serif font-normal text-[#1A1A1A] mb-3">
                ~200 m²
              </h4>
              <p className="text-xs text-[#525252] leading-relaxed font-light">
                Área estratégica en el sector de Lomas, Popayán, lista para ser desarrollada con una infraestructura optimizada.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E5E1D8] text-[10px] uppercase tracking-widest font-semibold text-[#8C8C8C]">
              Primera Etapa Proyectada
            </div>
          </div>

          {/* Primer Nivel */}
          <div className="bg-white rounded-2xl p-7 border border-[#E5E1D8] flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#FDF2F2] border border-[#E5E1D8] flex items-center justify-center text-[#B91C1C] mb-5">
                <Building className="w-4 h-4 text-[#B91C1C]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] block mb-1">
                PRIMER NIVEL
              </span>
              <h4 className="text-2xl font-serif font-normal text-[#1A1A1A] mb-3">
                Auditorio & Encuentro
              </h4>
              <ul className="space-y-2 text-xs text-[#525252] font-light">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
                  <span>Auditorio para reuniones comunitarias</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
                  <span>Espacio de recepción y bienvenida</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C]" />
                  <span>Zona exterior de convivencia y café</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E5E1D8] text-[10px] uppercase tracking-widest font-semibold text-[#8C8C8C]">
              Comunión e Inspiración
            </div>
          </div>

          {/* Segundo Nivel */}
          <div className="bg-white rounded-2xl p-7 border border-[#E5E1D8] flex flex-col justify-between">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#F3F1ED] border border-[#E5E1D8] flex items-center justify-center text-[#1A1A1A] mb-5">
                <Layers className="w-4 h-4 text-[#1A1A1A]" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8C8C8C] block mb-1">
                SEGUNDO NIVEL
              </span>
              <h4 className="text-2xl font-serif font-normal text-[#1A1A1A] mb-3">
                Salones de Formación
              </h4>
              <ul className="space-y-2 text-xs text-[#525252] font-light">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
                  <span>Aulas modulares de discipulado</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
                  <span>Salas para capacitación de líderes</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A1A1A]" />
                  <span>Espacios para mentoría personalizada</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E5E1D8] text-[10px] uppercase tracking-widest font-semibold text-[#8C8C8C]">
              Equipamiento Continuo
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
