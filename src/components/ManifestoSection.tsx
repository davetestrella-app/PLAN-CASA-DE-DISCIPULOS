import React from 'react';
import { Sparkles } from 'lucide-react';

export const ManifestoSection: React.FC = () => {
  return (
    <section className="py-28 bg-[#1A1A1A] text-white relative overflow-hidden text-center border-t border-[#E5E1D8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#B91C1C] mb-6 inline-flex items-center gap-2 font-bold">
          <Sparkles className="w-3 h-3 text-[#B91C1C]" />
          <span>EL MANIFIESTO</span>
          <Sparkles className="w-3 h-3 text-[#B91C1C]" />
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif tracking-tight leading-[1.05] text-white mb-12">
          "ESTO ES MÁS GRANDE QUE UN EDIFICIO."
        </h2>

        <div className="space-y-4 sm:space-y-5 text-lg sm:text-2xl font-serif italic text-[#A3A3A3] font-light leading-relaxed max-w-2xl mx-auto">
          <p className="text-white">Estamos soñando con un lugar.</p>
          <p className="text-[#B91C1C] font-normal">Pero realmente estamos soñando con personas.</p>
          <div className="w-10 h-px bg-white/20 mx-auto my-6" />
          <p>Personas que encuentren a Jesús.</p>
          <p>Personas que sean restauradas.</p>
          <p>Personas que aprendan a discipular.</p>
          <p>Personas que levanten a otras.</p>
          <div className="w-10 h-px bg-white/20 mx-auto my-6" />
          <p className="text-white font-normal">Familias transformadas.</p>
          <p className="text-white font-normal">Generaciones alcanzadas.</p>
          <p className="text-[#B91C1C] font-medium">Discípulos enviados.</p>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10">
          <span className="text-2xl sm:text-4xl font-serif text-white tracking-wide uppercase">
            "Por eso construimos."
          </span>
        </div>
      </div>
    </section>
  );
};
