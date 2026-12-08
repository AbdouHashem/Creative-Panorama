import { useEffect, useState } from 'react';
import { initDayCycle } from './lib/day-cycle';
import { TopPillNav } from './components/TopPillNav';
import { HeroSection } from './components/HeroSection';
import { RoomsSection } from './components/RoomsSection';
import { WaterSection } from './components/WaterSection';
import { IslandSection } from './components/IslandSection';
import { WeddingsSection } from './components/WeddingsSection';
import { EventsSection } from './components/EventsSection';
import { BookingSection } from './components/BookingSection';
import { FooterSection } from './components/FooterSection';
import { FloatingActions } from './components/FloatingActions';

export default function App() {
  const [selectedHallForQuote, setSelectedHallForQuote] = useState<string | null>(null);

  useEffect(() => {
    const cleanup = initDayCycle();
    return cleanup;
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectHallQuote = (hallName: string) => {
    setSelectedHallForQuote(hallName);
    scrollToSection('booking');
  };

  return (
    <div dir="rtl" lang="ar" className="relative min-h-dvh">
      {/* Fixed Global Day-Cycle Sky Layer & AA Scrim */}
      <div className="day-cycle-sky" aria-hidden="true" />
      <div className="day-cycle-scrim" aria-hidden="true" />

      <TopPillNav onNavigate={scrollToSection} />

      <main>
        <HeroSection onStartDay={() => scrollToSection('rooms')} />
        <RoomsSection />
        <WaterSection />
        <IslandSection />
        <WeddingsSection onSelectHallQuote={handleSelectHallQuote} />
        <EventsSection />
        <BookingSection
          selectedHall={selectedHallForQuote}
          onClearHall={() => setSelectedHallForQuote(null)}
        />
      </main>

      <FooterSection />
      <FloatingActions onQuickBook={() => scrollToSection('booking')} />
    </div>
  );
}
