import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { contentAr } from '../content/content.ar';

interface HeroSectionProps {
  onStartDay: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartDay }) => {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const { lines, discoverLabel, image } = contentAr.hero;

  return (
    <section
      id="hero"
      className="relative isolate -mt-[82px] flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-4 pt-28 pb-8 sm:px-8"
    >
      {/* Full-bleed Golden Hour Resort Background (horizontally mirrored so domes sit left & sky opens right) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          referrerPolicy="no-referrer"
          style={{
            objectPosition: image.objectPosition || '50% 55%',
            transform: entered ? 'scaleX(-1) scaleY(1)' : 'scaleX(-1.04) scaleY(1.04)',
          }}
          className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-entrance)]"
        />

        {/* Subtle right-side & bottom contrast scrim keeping sky & domes bright */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#0F1B45]/45 via-[#0F1B45]/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0F1B45]/45 via-transparent to-transparent"
        />
      </div>

      {/* Spacer for vertical balance below floating navbar */}
      <div className="h-4" aria-hidden="true" />

      {/* Right-aligned Stacked 3-Line Arabic Display Headline */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-start">
        <h1
          className="arabic-display flex flex-col items-start text-start font-bold leading-[1.06] text-white drop-shadow-[0_6px_24px_rgba(15,27,69,0.34)]"
          style={{ fontSize: 'clamp(58px, 8.5vw, 132px)' }}
        >
          {lines.map((line, index) => (
            <span
              key={line}
              style={{ transitionDelay: `${index * 130}ms` }}
              className={`block transition-all duration-700 ease-[var(--ease-entrance)] ${
                entered ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
              }`}
            >
              {line}
            </span>
          ))}
        </h1>
      </div>

      {/* Bottom-center Mouse + Discover ("اكتشف") Scroll Indicator */}
      <div className="relative z-10 flex justify-center pt-6">
        <button
          type="button"
          onClick={onStartDay}
          className="group inline-flex flex-col items-center gap-1.5 text-white drop-shadow-[0_2px_10px_rgba(15,27,69,0.5)] transition-opacity hover:opacity-85"
        >
          {/* Minimal Mouse Pill Icon */}
          <span
            aria-hidden="true"
            className="flex h-[32px] w-[20px] items-start justify-center rounded-full border-[1.75px] border-white/95 pt-1.5"
          >
            <span className="h-2 w-[2px] rounded-full bg-white" />
          </span>
          <span className="text-sm font-medium">{discoverLabel}</span>
          <ChevronDown
            className="-mt-1 h-4 w-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </section>
  );
};
