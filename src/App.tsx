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

const SECTION_IDS = ['hero', 'rooms', 'water', 'island', 'weddings', 'events', 'booking'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isNight, setIsNight] = useState(false);
  const [selectedHallForQuote, setSelectedHallForQuote] = useState<string | null>(null);

  useEffect(() => {
    const cleanup = initDayCycle((snapshot) => {
      setIsNight(snapshot.isNight);
    });
    return cleanup;
  }, []);

  // Track active section in viewport for sliding-pill nav highlight
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.25, rootMargin: '-15% 0px -35% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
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

      <TopPillNav
        activeSection={activeSection}
        isNight={isNight}
        onNavigate={scrollToSection}
      />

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
