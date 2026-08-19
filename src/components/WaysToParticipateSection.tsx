import React from 'react';
import { Flame, HandHelping, Heart, Coins, Share2, Megaphone, Check } from 'lucide-react';
import { WAYS_TO_PARTICIPATE } from '../data/projectData';

interface WaysToParticipateProps {
  onSelectAction: (actionId: string) => void;
}

export const WaysToParticipateSection: React.FC<WaysToParticipateProps> = ({ onSelectAction }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame':
        return <Flame className="w-4 h-4 text-[#B91C1C]" />;
      case 'Hands':
        return <HandHelping className="w-4 h-4 text-[#B91C1C]" />;
      case 'Heart':
        return <Heart className="w-4 h-4 text-[#B91C1C]" />;
      case 'Coins':
        return <Coins className="w-4 h-4 text-[#B91C1C]" />;
      case 'Share2':
        return <Share2 className="w-4 h-4 text-[#B91C1C]" />;
      case 'Megaphone':
        return <Megaphone className="w-4 h-4 text-[#B91C1C]" />;
      default:
        return <Heart className="w-4 h-4 text-[#B91C1C]" />;
    }
  };

  return (
    <section id="participar" className="py-24 bg-[#FDFCFB] relative border-t border-[#E5E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#B91C1C] mb-3 block">
            SECCIÓN 10 • PARTICIPACIÓN INTEGRAL
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#1A1A1A] tracking-tight leading-tight mb-6">
            "Tal vez tu aporte no sea dinero."
          </h2>
          <div className="w-12 h-0.5 bg-[#B91C1C] mx-auto mb-6" />
          <p className="text-base sm:text-lg text-[#525252] font-light leading-relaxed">
            Una casa espiritual se edifica con la entrega y el corazón de toda la comunidad.
          </p>
        </div>

        {/* 6 Ways to Participate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {WAYS_TO_PARTICIPATE.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectAction(item.id)}
              className="bg-white rounded-2xl p-7 border border-[#E5E1D8] hover:border-[#1A1A1A] cursor-pointer transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#FDF2F2] border border-[#E5E1D8] flex items-center justify-center group-hover:bg-[#1A1A1A] transition-colors">
                    <span className="group-hover:brightness-0 group-hover:invert transition-all">
                      {getIcon(item.icon)}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#8C8C8C] group-hover:text-[#B91C1C] transition-colors flex items-center gap-1">
                    <span>Sumarme</span>
                    <span>→</span>
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] mb-1 group-hover:text-[#B91C1C] transition-colors">
                  {item.action}
                </h3>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B91C1C] mb-3">
                  {item.tagline}
                </p>
                <p className="text-xs sm:text-sm text-[#525252] leading-relaxed font-light">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E1D8] text-[10px] text-[#8C8C8C] font-light flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B91C1C] shrink-0" />
                <span>{item.recommendedFor}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Narrative Manifest Card */}
        <div className="max-w-4xl mx-auto bg-[#1A1A1A] text-white rounded-3xl p-8 sm:p-12 text-center border border-[#E5E1D8]">
          <div className="space-y-2 text-sm sm:text-base text-[#A3A3A3] font-light leading-relaxed max-w-2xl mx-auto">
            <p>Algunas personas podrán aportar recursos.</p>
            <p>Otras podrán aportar tiempo.</p>
            <p>Otras conocimientos y experiencia.</p>
            <p>Otras contactos y alianzas.</p>
            <p>Otras servirán activamente en cada área.</p>
            <p>Otras discipularán y cuidarán a nuevos creyentes.</p>
            <p>Otras simplemente ayudarán a compartir la visión con entusiasmo.</p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-2xl sm:text-3xl font-serif text-white">
              "Todos podemos ser parte."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
