import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface NavbarProps {
  onOpenParticipationModal: (initialAction?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenParticipationModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '¿Qué es?', href: '#que-es' },
    { name: '¿Por qué?', href: '#por-que' },
    { name: 'El Sueño', href: '#el-sueno' },
    { name: 'Visión 24 Meses', href: '#vision' },
    { name: 'La Meta', href: '#meta' },
    { name: 'Los Discípulos', href: '#discipulos' },
    { name: 'Participar', href: '#participar' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FDFCFB]/95 backdrop-blur-md border-b border-[#E5E1D8] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-[#FDF2F2] text-[#B91C1C] flex items-center justify-center font-serif font-bold text-lg border border-[#E5E1D8] group-hover:bg-[#B91C1C] group-hover:text-white transition-colors">
            A
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[10px] tracking-[0.3em] font-bold text-[#B91C1C] uppercase font-sans mb-0.5">
              {PROJECT_INFO.organization} • {PROJECT_INFO.sede}
            </span>
            <span className="text-xl sm:text-2xl font-serif italic tracking-tight text-[#2D2D2D] leading-tight">
              {PROJECT_INFO.name}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[11px] uppercase tracking-widest font-semibold text-[#8C8C8C] hover:text-[#1A1A1A] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            id="nav-participate-btn"
            onClick={() => onOpenParticipationModal()}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B91C1C] hover:bg-black text-white font-bold text-[10px] sm:text-[11px] uppercase tracking-widest transition-colors cursor-pointer"
          >
            <span>Quiero ser parte</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden flex items-center">
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-[#1A1A1A] hover:bg-[#F3F1ED] transition-colors"
            aria-label="Abrir menú de navegación"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FDFCFB] border-b border-[#E5E1D8] px-6 py-6 space-y-4 shadow-lg animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs uppercase tracking-widest font-semibold text-[#525252] hover:text-[#B91C1C] py-1 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-[#E5E1D8]">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenParticipationModal();
              }}
              className="w-full py-3 rounded-full bg-[#B91C1C] hover:bg-black text-white text-[11px] font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 transition-colors"
            >
              <span>Quiero ser parte</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
