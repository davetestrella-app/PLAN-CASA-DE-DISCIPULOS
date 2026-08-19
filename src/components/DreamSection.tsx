import React, { useState } from 'react';
import { Layers, Maximize2, AlertCircle, Eye, Building, ExternalLink, Video } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface DreamSectionProps {
  onOpenMediaModal: (type: 'render', index?: number) => void;
}

export const DreamSection: React.FC<DreamSectionProps> = ({ onOpenMediaModal }) => {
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

        {/* Big Architectural Video & Render Showcase Banner */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#E5E1D8]">
            <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-black border border-[#E5E1D8] shadow-inner group">
              {/* Google Drive Embedded Video Player */}
              <iframe
                src={`https://drive.google.com/file/d/${PROJECT_INFO.media.videoDriveId}/preview`}
                title="Video Oficial - Concepto Arquitectónico y Visión Casa de Discípulos"
                className="w-full h-full border-0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>

            {/* Video Controls / Actions Bar */}
            <div className="mt-4 pt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F2] text-[#B91C1C] text-[10px] font-bold uppercase tracking-wider border border-[#E5E1D8]">
                  <Video className="w-3 h-3 text-[#B91C1C]" />
                  <span>Video Oficial del Proyecto</span>
                </span>
                <span className="text-xs text-[#737373] font-light">
                  La Alianza • Sede Lomas, Popayán
                </span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => onOpenMediaModal('render', 0)}
                  className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#F3F1ED] hover:bg-[#E5E1D8] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#B91C1C]" />
                  <span>Ver Renders</span>
                </button>

                <a
                  href={PROJECT_INFO.media.videoDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-[#1A1A1A] hover:bg-black text-white text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Abrir en Drive</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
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
