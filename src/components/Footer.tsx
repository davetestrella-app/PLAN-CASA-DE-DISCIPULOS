import React from 'react';
import { Heart, MessageSquare, Mail, MapPin, Instagram, Facebook, Youtube, Sparkles } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A1A1A] text-[#A3A3A3] pt-20 pb-12 border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Identity & Mission */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#B91C1C] text-white flex items-center justify-center font-serif font-bold text-lg">
                A
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#E5E1D8] block font-mono">
                  {PROJECT_INFO.organization} • {PROJECT_INFO.sede}
                </span>
                <span className="text-lg font-serif font-bold text-white tracking-tight">
                  {PROJECT_INFO.name}
                </span>
              </div>
            </div>

            <p className="text-sm font-serif italic text-white/90 pt-2">
              "{PROJECT_INFO.mainQuote}"
            </p>

            <p className="text-xs text-[#8C8C8C] font-light leading-relaxed max-w-sm">
              Una visión para crear un espacio físico y formativo dedicado a levantar discipuladores, capacitar líderes y enviar discípulos a transformar la sociedad.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8C8C] font-semibold block mb-2">
              SECCIONES DE LA VISIÓN
            </span>
            <ul className="space-y-2 text-xs text-[#A3A3A3]">
              <li>
                <a href="#que-es" className="hover:text-white transition-colors">
                  01. ¿Qué es Casa de Discípulos?
                </a>
              </li>
              <li>
                <a href="#por-que" className="hover:text-white transition-colors">
                  02. ¿Por qué la construimos?
                </a>
              </li>
              <li>
                <a href="#el-sueno" className="hover:text-white transition-colors">
                  03. El Concepto Arquitectónico
                </a>
              </li>
              <li>
                <a href="#vision" className="hover:text-white transition-colors">
                  04. Visión a 24 Meses (2026-2028)
                </a>
              </li>
              <li>
                <a href="#meta" className="hover:text-white transition-colors">
                  05. La Meta y Presupuesto
                </a>
              </li>
              <li>
                <a href="#discipulos" className="hover:text-white transition-colors">
                  06. Los Discípulos son Primero
                </a>
              </li>
              <li>
                <a href="#participar" className="hover:text-white transition-colors">
                  07. Cómo Puedo Participar
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Location */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8C8C8C] font-semibold block mb-2">
              CONTACTO & COMUNIDAD
            </span>

            <div className="space-y-2.5 text-xs text-[#A3A3A3]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
                <span>Lomas, Popayán, Cauca, Colombia</span>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
                <a
                  href={`https://wa.me/${PROJECT_INFO.contact.whatsappNumber.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {PROJECT_INFO.contact.whatsappDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
                <a
                  href={`mailto:${PROJECT_INFO.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {PROJECT_INFO.contact.email}
                </a>
              </div>
            </div>

            {/* Social Links Placeholders */}
            <div className="pt-2">
              <span className="text-[10px] uppercase tracking-wider text-[#8C8C8C] block mb-2 font-mono">
                Redes institucionales
              </span>
              <div className="flex items-center gap-2 text-[#A3A3A3]">
                <a
                  href={PROJECT_INFO.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:text-white hover:border-white/25 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROJECT_INFO.contact.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:text-white hover:border-white/25 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROJECT_INFO.contact.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:text-white hover:border-white/25 transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Ethos */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#8C8C8C]">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span>© {new Date().getFullYear()} La Alianza Sede Lomas • Popayán. Todos los derechos reservados.</span>
          </div>

          <div className="flex items-center gap-1 text-[#A3A3A3]">
            <span>Construyendo la Casa sin dejar de construir personas</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
