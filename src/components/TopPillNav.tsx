import React, { useEffect, useState } from 'react';
import { ASSETS, contentAr } from '../content/content.ar';

interface TopPillNavProps {
  onNavigate: (sectionId: string) => void;
}

export const TopPillNav: React.FC<TopPillNavProps> = ({ onNavigate }) => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-5 sm:px-8">
      <div className="mx-auto max-w-[1280px]">
        <nav
          aria-label="التنقل الرئيسي"
          className={`flex items-center justify-between rounded-full border px-3 py-2 transition-all duration-300 sm:px-4 ${
            hasScrolled
              ? 'border-white/60 bg-white/55 shadow-[var(--shadow-blue-soft)] backdrop-blur-[18px]'
              : 'border-transparent bg-transparent shadow-none backdrop-blur-none'
          }`}
        >
          {/* Icon-only Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hero');
            }}
            aria-label={contentAr.brandName}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-200 hover:scale-105"
          >
            <span
              role="img"
              aria-label={contentAr.brandName}
              className={`inline-block h-9 w-9 transition-colors duration-300 ${
                hasScrolled ? 'bg-[var(--navy)]' : 'bg-white'
              }`}
              style={{
                WebkitMaskImage: `url(${ASSETS.logoIcon})`,
                maskImage: `url(${ASSETS.logoIcon})`,
                WebkitMaskSize: 'contain',
                maskSize: 'contain',
                WebkitMaskRepeat: 'no-repeat',
                maskRepeat: 'no-repeat',
                WebkitMaskPosition: 'center',
                maskPosition: 'center',
              }}
            />
          </a>

          {/* Single Primary CTA */}
          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('booking');
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--navy)] px-7 py-2 text-sm font-medium whitespace-nowrap text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--dome-blue)]"
          >
            {contentAr.hero.cta}
          </a>
        </nav>
      </div>
    </header>
  );
};
