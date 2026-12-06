import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, Umbrella, Waves, Baby } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ArchPhotoFrame } from './ArchPhotoFrame';
import { RevealHeadline } from './RevealHeadline';

type FacilityKey = 'pool' | 'kids' | 'beach';

interface RippleDot {
  id: number;
  x: number;
  y: number;
}

export const WaterSection: React.FC = () => {
  const filterId = useId();
  const [selectedFacility, setSelectedFacility] = useState<FacilityKey>('pool');
  const [ripples, setRipples] = useState<RippleDot[]>([]);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const lastRippleTime = useRef(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Gentle ambient turbulence oscillation (disabled when reduced motion is active)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let phase = 0;

    const tick = () => {
      phase += 0.015;
      if (turbulenceRef.current) {
        const bfX = 0.012 + Math.sin(phase) * 0.0025;
        const bfY = 0.022 + Math.cos(phase * 0.8) * 0.003;
        turbulenceRef.current.setAttribute('baseFrequency', `${bfX.toFixed(4)} ${bfY.toFixed(4)}`);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const spawnRipple = (clientX: number, clientY: number, rect: DOMRect) => {
    const now = performance.now();
    if (now - lastRippleTime.current < 140) return;
    lastRippleTime.current = now;

    const x = ((clientX - rect.left) / rect.width) * 100;
    const y = ((clientY - rect.top) / rect.height) * 100;
    const id = now;

    setRipples((prev) => [...prev.slice(-5), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 950);
  };

  const activePhoto = contentAr.water.facilities[selectedFacility];

  const iconFor = (id: FacilityKey) => {
    if (id === 'pool') return <Waves className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />;
    if (id === 'kids') return <Baby className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />;
    return <Umbrella className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />;
  };

  const scrollToIsland = () => {
    document.getElementById('island')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="water"
      ref={sectionRef}
      className="relative mx-auto max-w-[1280px] px-4 py-[clamp(80px,11vw,176px)] sm:px-8"
    >
      {/* Subtle SVG Water-Ripple Filter (<= 2% displacement scale) */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.012 0.022"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="6"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Copy Column */}
        <div className="space-y-6 lg:col-span-5">
          <p className="text-sm font-medium text-[var(--ink-soft)]">
            {contentAr.water.moment}
          </p>
          <RevealHeadline
            text={contentAr.water.headline}
            highlightWord={contentAr.water.highlightWord}
            className="text-[var(--ink)]"
          />
          <p className="max-w-[46ch] leading-[1.7] text-[var(--ink-soft)]">
            {contentAr.water.text}
          </p>

          {/* Interactive Facility Controls */}
          <div
            role="tablist"
            aria-label="المرافق المائية"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {contentAr.water.chips.map((chip) => {
              const active = selectedFacility === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFacility(chip.id)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    active
                      ? 'bg-[var(--navy)] text-white shadow-[var(--shadow-blue-soft)]'
                      : 'border border-[var(--navy)]/20 bg-white/75 text-[var(--navy)] hover:bg-white'
                  }`}
                >
                  {iconFor(chip.id)}
                  <span>{chip.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={scrollToIsland}
              className="group inline-flex h-[56px] items-center gap-3 rounded-full bg-[var(--dome-blue)] px-8 text-base font-medium text-white shadow-[var(--shadow-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--navy)]"
            >
              <span>{contentAr.water.cta}</span>
              <ArrowLeft
                className="h-5 w-5 stroke-[1.75] transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Pool / Facility Arch Frame with cursor/tap water ripple */}
        <div className="lg:col-span-7">
          <div
            onMouseMove={(e) => spawnRipple(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect())}
            onClick={(e) => spawnRipple(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect())}
            className="relative cursor-pointer"
          >
            <ArchPhotoFrame
              photo={activePhoto}
              isOpen={inView}
              className="aspect-[16/13] w-full"
              imgClassName={`scale-[1.24] origin-[50%_84%] ${
                selectedFacility === 'pool' ? 'brightness-[1.09] saturate-[1.08]' : ''
              }`}
            >
              {/* Subtle water ripple overlay band on the lower water half */}
              {selectedFacility === 'pool' && !activePhoto.isPlaceholder && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] opacity-25 mix-blend-screen"
                  style={{
                    filter: `url(#${filterId})`,
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(207, 227, 247, 0.45) 100%)',
                  }}
                />
              )}

              {/* Interactive Ripple Rings */}
              {ripples.map((r) => (
                <span
                  key={r.id}
                  aria-hidden="true"
                  style={{ left: `${r.x}%`, top: `${r.y}%` }}
                  className="water-ripple-ring pointer-events-none absolute h-16 w-16 rounded-full border-2 border-white/75"
                />
              ))}

              {/* Subtle bottom caption bar */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--navy)]/80 via-[var(--navy)]/30 to-transparent px-6 pt-12 pb-5 text-white">
                <p className="text-sm font-medium">{activePhoto.caption}</p>
              </div>
            </ArchPhotoFrame>
          </div>
        </div>
      </div>
    </section>
  );
};
