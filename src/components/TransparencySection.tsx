import React from 'react';
import { FileText, CheckCircle, Clock, Calendar, Download, Shield } from 'lucide-react';
import { TRANSPARENCY_REPORTS } from '../data/projectData';

export const TransparencySection: React.FC = () => {
  return (
    <section id="transparencia" className="py-24 bg-[#FDFCFB] relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 12 • INTEGRIDAD & RENDICIÓN DE CUENTAS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "Si caminamos juntos, caminamos con transparencia."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            Mantenemos una política de comunicación abierta y clara sobre cada avance, recurso recibido y decisión tomada en el camino.
          </p>
        </div>

        {/* 4 Pillars of Communication */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-5xl mx-auto mb-14">
          <div className="bg-white p-5 rounded-2xl border border-[#E5E1D8] text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#B91C1C] block mb-1">
              01 • AVANCES
            </span>
            <p className="text-xs text-[#525252] font-light">Cronograma y estado de la obra</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E5E1D8] text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#B91C1C] block mb-1">
              02 • RECURSOS
            </span>
            <p className="text-xs text-[#525252] font-light">Ingresos y destino de fondos</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E5E1D8] text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#B91C1C] block mb-1">
              03 • PRESUPUESTO
            </span>
            <p className="text-xs text-[#525252] font-light">Cotizaciones y costos reales</p>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-[#E5E1D8] text-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#B91C1C] block mb-1">
              04 • PRÓXIMOS PASOS
            </span>
            <p className="text-xs text-[#525252] font-light">Metas a corto y mediano plazo</p>
          </div>
        </div>

        {/* Timeline of Reports / Placeholders */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#E5E1D8]">
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E1D8] mb-6">
            <div className="flex items-center gap-3">
              <Shield className="w-5 h-5 text-[#B91C1C]" />
              <div>
                <h3 className="text-base sm:text-lg font-serif font-bold text-[#1A1A1A]">
                  Módulo de Informes Periódicos
                </h3>
                <span className="text-xs text-[#8C8C8C] font-light">
                  Publicaciones periódicas para la comunidad y donantes
                </span>
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-widest px-3 py-1 bg-[#F3F1ED] rounded-full text-[#525252] font-semibold hidden sm:inline-block">
              Acceso Abierto
            </span>
          </div>

          <div className="space-y-4">
            {TRANSPARENCY_REPORTS.map((report, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl border border-[#E5E1D8] bg-[#FDFCFB] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1">
                    {report.status === 'Publicado' ? (
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Clock className="w-4 h-4 text-amber-600" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-serif font-bold text-[#1A1A1A]">
                        {report.title}
                      </h4>
                      <span className="text-[9px] font-semibold uppercase px-2 py-0.5 rounded bg-[#F3F1ED] text-[#525252]">
                        {report.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#525252] leading-relaxed font-light">
                      {report.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 sm:shrink-0 pl-8 sm:pl-0">
                  <span
                    className={`text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-medium ${
                      report.status === 'Publicado'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {report.status}
                  </span>
                  <span className="text-[10px] text-[#8C8C8C] font-mono">
                    {report.date}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Footer note on transparency */}
          <div className="mt-8 pt-6 border-t border-[#E5E1D8] text-center">
            <p className="text-xs text-[#8C8C8C] italic">
              * Los informes financieros oficiales serán presentados en asambleas periódicas y estarán disponibles en formato digital para todos los miembros y aliados vinculados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
