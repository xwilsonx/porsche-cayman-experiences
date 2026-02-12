import React, { Suspense, useEffect } from 'react';
import DynamicBackground from './components/DynamicBackground';
import Hero from './components/Hero';
import InfoSection from './components/InfoSection';
import PerformanceDashboard from './components/PerformanceDashboard';
import Navigation from './components/Navigation';
import { SECTIONS, PORSCHE_COLORS, PorscheColor } from './constants';
import Configurator from './components/Configurator';
import AudioManager from './components/AudioManager';
import AudioToggle from './components/AudioToggle';
import ScrollProgress from './components/ScrollProgress';
import Lightbox from './components/Lightbox';
import KeyboardNav from './components/KeyboardNav';
import BuildSummary from './components/BuildSummary';
import Timeline from './components/Timeline';
import TestDriveCTA from './components/TestDriveCTA';

const App: React.FC = () => {
  // --- State ---
  const [selectedColor, setSelectedColor] = React.useState<PorscheColor>(PORSCHE_COLORS[1]);
  const [isMuted, setIsMuted] = React.useState(true);
  const [lightbox, setLightbox] = React.useState<{ imageUrl: string; title: string; subtitle: string } | null>(null);
  const [showBuildSummary, setShowBuildSummary] = React.useState(false);

  // --- URL-based color restore ---
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const colorSlug = params.get('color');
    if (colorSlug) {
      const match = PORSCHE_COLORS.find(
        c => c.name.toLowerCase().replace(/\s+/g, '-') === colorSlug
      );
      if (match) setSelectedColor(match);
    }
  }, []);

  // --- Handlers ---
  const handleImageClick = (imageUrl: string, title: string, subtitle: string) => {
    setLightbox({ imageUrl, title, subtitle });
  };

  const handleEscape = () => {
    if (lightbox) setLightbox(null);
    if (showBuildSummary) setShowBuildSummary(false);
  };

  return (
    <div className="relative w-full min-h-screen font-sans selection:bg-porsche-yellow selection:text-black">
      {/* Utilities */}
      <ScrollProgress />
      <KeyboardNav onEscape={handleEscape} />

      {/* 3D Background */}
      <Suspense fallback={<div className="fixed inset-0 bg-porsche-dark" />}>
        <DynamicBackground selectedColor={selectedColor} />
      </Suspense>

      {/* Audio */}
      <AudioManager isMuted={isMuted} />

      {/* Floating Controls */}
      <Configurator
        selectedColor={selectedColor}
        onColorSelect={setSelectedColor}
        onShareClick={() => setShowBuildSummary(true)}
      />
      <AudioToggle isMuted={isMuted} onToggle={() => setIsMuted(!isMuted)} />

      {/* Main Content */}
      <main className="relative z-10 md:pl-32 transition-all duration-300">
        <Hero />

        {SECTIONS.map((section, index) => (
          <InfoSection
            key={section.id}
            {...section}
            reversed={index % 2 !== 0}
            index={index}
            onImageClick={handleImageClick}
          />
        ))}

        <Timeline />

        <PerformanceDashboard />

        <TestDriveCTA />

        <footer className="py-12 text-center text-gray-600 text-sm relative z-10 bg-black">
          <p>© Porsche AG. All concepts derived from official brochure material.</p>
          <p className="mt-2">Code of the Curve.</p>
        </footer>
      </main>

      {/* Navigation */}
      <Navigation />

      {/* Overlays */}
      <Lightbox
        isOpen={!!lightbox}
        imageUrl={lightbox?.imageUrl || ''}
        title={lightbox?.title || ''}
        subtitle={lightbox?.subtitle || ''}
        onClose={() => setLightbox(null)}
      />
      <BuildSummary
        selectedColor={selectedColor}
        isOpen={showBuildSummary}
        onClose={() => setShowBuildSummary(false)}
      />
    </div>
  );
};

export default App;
