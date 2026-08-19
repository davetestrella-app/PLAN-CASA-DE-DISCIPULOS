import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WhatIsSection } from './components/WhatIsSection';
import { WhySection } from './components/WhySection';
import { DreamSection } from './components/DreamSection';
import { TimelineSection } from './components/TimelineSection';
import { GoalSection } from './components/GoalSection';
import { StrategySection } from './components/StrategySection';
import { ValueLadderSection } from './components/ValueLadderSection';
import { DisciplesFirstSection } from './components/DisciplesFirstSection';
import { SeasonsSection } from './components/SeasonsSection';
import { WaysToParticipateSection } from './components/WaysToParticipateSection';
import { GenerositySection } from './components/GenerositySection';
import { TransparencySection } from './components/TransparencySection';
import { ManifestoSection } from './components/ManifestoSection';
import { SummaryFaqSection } from './components/SummaryFaqSection';
import { CallToActionSection } from './components/CallToActionSection';
import { ParticipationModal } from './components/ParticipationModal';
import { MediaModal } from './components/MediaModal';
import { Footer } from './components/Footer';

export default function App() {
  const [participationModalOpen, setParticipationModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState<string | undefined>(undefined);

  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [mediaType, setMediaType] = useState<'render' | 'video'>('render');
  const [mediaIndex, setMediaIndex] = useState(0);

  const handleOpenParticipation = (initialAction?: string) => {
    setSelectedAction(initialAction);
    setParticipationModalOpen(true);
  };

  const handleOpenMedia = (type: 'render' | 'video', initialIdx: number = 0) => {
    setMediaType(type);
    setMediaIndex(initialIdx);
    setMediaModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 font-sans selection:bg-red-900 selection:text-white">
      {/* Navigation Header */}
      <Navbar onOpenParticipationModal={handleOpenParticipation} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenParticipationModal={() => handleOpenParticipation()}
          onOpenMediaModal={handleOpenMedia}
        />

        {/* Sección 01: ¿Qué es Casa de Discípulos? */}
        <WhatIsSection />

        {/* Sección 02: ¿Por qué? */}
        <WhySection onOpenMediaModal={() => handleOpenMedia('video')} />

        {/* Sección 03: El Sueño (Concepto Arquitectónico) */}
        <DreamSection onOpenMediaModal={handleOpenMedia} />

        {/* Sección 04: La Visión a 24 Meses (Timeline) */}
        <TimelineSection />

        {/* Sección 05: La Meta ($500 - $600 Millones COP) */}
        <GoalSection />

        {/* Sección 06: ¿Cómo pensamos lograrlo? (5 Canales) */}
        <StrategySection />

        {/* Sección 07: La Escalera de Valor */}
        <ValueLadderSection />

        {/* Sección 08: Los Discípulos son Primero */}
        <DisciplesFirstSection />

        {/* Sección 09: Las 4 Temporadas */}
        <SeasonsSection />

        {/* Sección 10: Todos pueden ser parte */}
        <WaysToParticipateSection onSelectAction={handleOpenParticipation} />

        {/* Sección 11: Generosidad sin Presión */}
        <GenerositySection />

        {/* Sección 12: Transparencia */}
        <TransparencySection />

        {/* Sección 13: Manifiesto */}
        <ManifestoSection />

        {/* Resumen de las 8 Preguntas Esenciales */}
        <SummaryFaqSection />

        {/* Sección Final: ¿Quieres ser parte? */}
        <CallToActionSection onOpenParticipationModal={handleOpenParticipation} />
      </main>

      {/* Institutional Footer */}
      <Footer />

      {/* Interactive Participation Modal */}
      <ParticipationModal
        isOpen={participationModalOpen}
        onClose={() => setParticipationModalOpen(false)}
        initialAction={selectedAction}
      />

      {/* Google Drive Media Gallery Modal */}
      <MediaModal
        isOpen={mediaModalOpen}
        onClose={() => setMediaModalOpen(false)}
        initialType={mediaType}
        initialIndex={mediaIndex}
      />
    </div>
  );
}
