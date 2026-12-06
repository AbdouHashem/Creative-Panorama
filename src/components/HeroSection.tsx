import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ArchPhotoFrame } from './ArchPhotoFrame';

interface HeroSectionProps {
  onStartDay: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartDay }) => {
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const { headlineParts, sub, cta, scrollHint, image } = contentAr.hero;

  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-[calc(100dvh-96px)] max-w-[1280px] flex-col items-center justify-between px-4 pt-6 pb-10 sm:px-8 sm:pt-10"
    >
      {/* Horizon sky opening glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-12 -z-10 mx-auto h-[360px] max-w-3xl rounded-full bg-white/40 blur-3xl transition-all duration-[1300ms] ease-[var(--ease-entrance)] ${
          entered ? 'scale-100 opacity-70' : 'scale-75 opacity-0'
        }`}
      />

      {/* Main overlapping composition: headline overlaps the arch dome photo */}
      <div className="relative flex w-full flex-col items-center">
        {/* Hero Headline — overlaps the top of the arch */}
        <div className="relative z-20 text-center">
          <h1
            className="text-balance font-black leading-[1.08] text-[var(--ink)]"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            <span
              className={`inline-block transition-all duration-700 ease-[var(--ease-entrance)] ${
                entered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {headlineParts.before}
            </span>{' '}
            <span
              className={`inline-block transition-all duration-700 delay-150 ease-[var(--ease-entrance)] ${
                entered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <span
                className={`highlight-wave text-[1.12em] ${
                  entered ? 'is-revealed' : ''
                }`}
              >
                <svg
                  viewBox="0 0 320 120"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="highlight-wave-svg"
                >
                  <path
                    d="M12,24 C48,6 84,38 124,20 C164,2 204,36 244,18 C276,4 300,14 312,28 C318,48 318,76 310,94 C284,114 248,88 208,104 C168,120 128,88 88,104 C52,118 22,108 10,92 C2,72 2,42 12,24 Z"
                    fill="var(--dome-blue)"
                  />
                  <path
                    d="M18,30 C54,14 90,42 130,25 C170,8 210,40 250,23 C276,12 296,19 306,30"
                    fill="none"
                    stroke="rgba(207, 227, 247, 0.35)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
                {headlineParts.highlight}
              </span>
            </span>
            <span
              className={`inline-block transition-all duration-700 delay-300 ease-[var(--ease-entrance)] ${
                entered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              {headlineParts.after}
            </span>
          </h1>
        </div>

        {/* Arch-masked dome photography rising into the arch */}
        <div className="relative z-10 -mt-5 w-full max-w-[780px] sm:-mt-9 md:-mt-12">
          <div
            className={`transition-all duration-[1100ms] ease-[var(--ease-entrance)] ${
              entered ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <ArchPhotoFrame
              photo={image}
              priority
              isOpen={entered}
              className="aspect-[10/9] w-full sm:aspect-[16/12]"
              imgClassName="scale-[1.28] origin-[50%_88%]"
            />
          </div>
        </div>

        {/* Subheadline & Primary CTA */}
        <div
          className={`relative z-20 mt-8 flex max-w-[54ch] flex-col items-center gap-6 text-center transition-all duration-700 delay-300 ease-[var(--ease-entrance)] ${
            entered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <p
            className="font-medium leading-[1.6] text-[var(--ink)]"
            style={{ fontSize: 'var(--text-sub)' }}
          >
            {sub}
          </p>

          <button
            type="button"
            onClick={onStartDay}
            className="group inline-flex h-[56px] items-center gap-3 rounded-full bg-[var(--dome-blue)] px-8 text-base font-medium text-white shadow-[var(--shadow-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--navy)]"
          >
            <span>{cta}</span>
            <ArrowLeft
              className="h-5 w-5 stroke-[1.75] transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Gentle scroll cue */}
      <a
        href="#rooms"
        onClick={(e) => {
          e.preventDefault();
          onStartDay();
        }}
        className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-soft)] transition-opacity hover:opacity-80"
      >
        <ArrowDown className="h-4 w-4 animate-bounce stroke-[1.75]" aria-hidden="true" />
        <span>{scrollHint}</span>
      </a>
    </section>
  );
};
