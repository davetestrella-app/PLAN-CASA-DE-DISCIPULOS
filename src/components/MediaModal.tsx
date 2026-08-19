import React, { useState } from 'react';
import { X, ExternalLink, Image as ImageIcon, Video, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'render' | 'video';
  initialIndex?: number;
}

export const MediaModal: React.FC<MediaModalProps> = ({
  isOpen,
  onClose,
  initialType = 'render',
  initialIndex = 0,
}) => {
  const [activeType, setActiveType] = useState<'render' | 'video'>(initialType);
  const [renderIndex, setRenderIndex] = useState<number>(initialIndex);

  if (!isOpen) return null;

  const renders = [
    {
      title: 'Render Arquitectónico - Fachada y Acceso Principal',
      driveId: PROJECT_INFO.media.renderDriveId1,
      driveUrl: PROJECT_INFO.media.renderDriveUrl1,
      fallbackImg:
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80',
      description:
        'Concepto preliminar de diseño para la primera etapa en el lote de ~200 m² en Lomas, Popayán.',
    },
    {
      title: 'Render Arquitectónico - Salones y Espacio de Discipulado',
      driveId: PROJECT_INFO.media.renderDriveId2,
      driveUrl: PROJECT_INFO.media.renderDriveUrl2,
      fallbackImg:
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=80',
      description:
        'Distribución de salones modulares pensados para formación, talleres bíblicos y reuniones de líderes.',
    },
  ];

  const currentRender = renders[renderIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs animate-fadeIn">
      <div className="bg-[#1A1A1A] text-white rounded-3xl max-w-4xl w-full border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveType('render')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeType === 'render'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-white/10 text-[#A3A3A3] hover:bg-white/15 hover:text-white'
              }`}
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Renders del Proyecto</span>
            </button>

            <button
              onClick={() => setActiveType('video')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeType === 'video'
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-white/10 text-[#A3A3A3] hover:bg-white/15 hover:text-white'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>Video Oficial</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#8C8C8C] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeType === 'render' ? (
            <div className="space-y-4">
              <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-black border border-white/10 flex items-center justify-center">
                {/* Embed Google Drive Preview or clean high-res view */}
                <iframe
                  src={`https://drive.google.com/file/d/${currentRender.driveId}/preview`}
                  title={currentRender.title}
                  className="w-full h-full border-0"
                  allow="autoplay"
                />
              </div>

              {/* Navigation and Description */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <div>
                  <h4 className="text-base font-serif font-bold text-white">
                    {currentRender.title}
                  </h4>
                  <p className="text-xs text-[#A3A3A3] font-light mt-0.5">
                    {currentRender.description}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setRenderIndex((prev) => (prev > 0 ? prev - 1 : renders.length - 1))}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
                      aria-label="Anterior render"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono px-2 text-[#8C8C8C]">
                      {renderIndex + 1} / {renders.length}
                    </span>
                    <button
                      onClick={() => setRenderIndex((prev) => (prev < renders.length - 1 ? prev + 1 : 0))}
                      className="p-2 rounded-xl bg-white/10 hover:bg-white/15 text-white transition-colors cursor-pointer"
                      aria-label="Siguiente render"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <a
                    href={currentRender.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-[#D4D4D4] hover:text-white text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Abrir en Drive</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative aspect-16/9 rounded-2xl overflow-hidden bg-black border border-white/10">
                <iframe
                  src={`https://drive.google.com/file/d/${PROJECT_INFO.media.videoDriveId}/preview`}
                  title="Video de Visión Casa de Discípulos"
                  className="w-full h-full border-0"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <div>
                  <h4 className="text-base font-serif font-bold text-white">
                    Video de Visión: Casa de Discípulos
                  </h4>
                  <p className="text-xs text-[#A3A3A3] font-light mt-0.5">
                    Presentación institucional y espiritual de La Alianza Sede Lomas, Popayán.
                  </p>
                </div>

                <a
                  href={PROJECT_INFO.media.videoDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#B91C1C] hover:bg-white hover:text-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Ver en Google Drive</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
