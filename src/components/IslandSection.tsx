import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ArchPhotoFrame } from './ArchPhotoFrame';
import { RevealHeadline } from './RevealHeadline';

export const IslandSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [boatProgress, setBoatProgress] = useState(0);
  const [galleryInView, setGalleryInView] = useState(false);

  // Scroll-linked boat trip progress inside the sticky track
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setBoatProgress(0.82);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setBoatProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const el = galleryRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setGalleryInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Boat moves from right (+34%) to left (-34%) in RTL as scroll progresses
  const boatX = 32 - boatProgress * 64;
  // Subtle ±6% parallax on background dunes and ±8% on foreground waves
  const bgParallaxX = (boatProgress - 0.5) * 8;
  const fgParallaxX = (0.5 - boatProgress) * 12;
  const landed = boatProgress > 0.72;

  return (
    <section
      id="island"
      className="relative mx-auto max-w-[1280px] px-4 py-[clamp(80px,11vw,176px)] sm:px-8"
    >
      {/* Copy Header */}
      <div className="mb-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[54ch] space-y-5">
          <p className="text-sm font-medium text-[var(--ink-soft)]">
            {contentAr.island.moment}
          </p>
          <RevealHeadline
            text={contentAr.island.headline}
            highlightWord={contentAr.island.highlightWord}
            className="text-[var(--ink)]"
          />
          <p className="max-w-[50ch] leading-[1.7] text-[var(--ink-soft)]">
            {contentAr.island.text}
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
          className="group inline-flex h-[56px] items-center gap-3 rounded-full bg-[var(--dome-blue)] px-8 text-base font-medium text-white shadow-[var(--shadow-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--navy)]"
        >
          <span>{contentAr.island.cta}</span>
          <ArrowLeft
            className="h-5 w-5 stroke-[1.75] transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Pinned Boat Crossing Sequence (native scroll sticky track) */}
      <div
        ref={trackRef}
        className="relative mb-16 md:min-h-[155vh]"
      >
        <div className="sticky top-24 overflow-hidden rounded-[24px] border border-white/50 bg-white/35 p-5 shadow-[var(--shadow-blue)] backdrop-blur-sm sm:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--ink-soft)]">
            <span className="inline-flex items-center gap-2 font-medium text-[var(--navy)]">
              <Compass className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
              <span>{contentAr.island.scrollPrompt}</span>
            </span>
            <span className="tabular-nums text-xs font-medium text-[var(--navy)]/75">
              {landed ? 'وصلنا الجزيرة' : 'في الطريق عبر قارون'}
            </span>
          </div>

          {/* Lake & Island Illustrated Stage */}
          <div className="relative h-[300px] w-full overflow-hidden rounded-t-[180px] rounded-b-[18px] bg-gradient-to-b from-[#DCECFB] via-[#9DCBEE] to-[#2F7CC0] sm:h-[360px]">
            {/* Sun */}
            <div
              aria-hidden="true"
              className="absolute top-8 start-10 h-16 w-16 rounded-full bg-[var(--sun)]/85 blur-[1px] transition-transform duration-300"
              style={{
                transform: `translateY(${boatProgress * 34}px)`,
              }}
            />

            {/* Background Horizon & Sand Dunes (±6% parallax) */}
            <svg
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[38%] h-28 w-[112%] -ms-[6%]"
              style={{ transform: `translate3d(${bgParallaxX}%, 0, 0)` }}
            >
              <path
                d="M0,180 L0,110 Q160,65 340,108 T700,98 T1020,76 L1200,95 L1200,180 Z"
                fill="#E9D9BD"
                opacity="0.72"
              />
            </svg>

            {/* Right Shore (Departure Point) */}
            <div
              aria-hidden="true"
              className="absolute end-0 bottom-0 h-[44%] w-[24%] rounded-tl-[80px] bg-gradient-to-t from-[#D8C29B] to-[#E9D9BD]"
            />

            {/* Left Shore (Island Camp Destination + Bedouin Tent + Tea Glass with Steam) */}
            <div
              aria-hidden="true"
              className="absolute start-0 bottom-0 flex h-[54%] w-[44%] items-end justify-start rounded-tr-[110px] bg-gradient-to-t from-[#D6BD94] to-[#EFE2C9] p-4 sm:w-[36%] sm:p-6"
            >
              <div
                className={`flex items-end gap-4 transition-all duration-700 ease-[var(--ease-entrance)] ${
                  landed ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-75'
                }`}
              >
                {/* Bedouin Tent SVG */}
                <svg
                  viewBox="0 0 120 84"
                  className="h-16 w-24 shrink-0 sm:h-20 sm:w-28"
                  aria-hidden="true"
                >
                  <polygon points="10,76 60,12 110,76" fill="#C8352B" />
                  <polygon points="34,76 60,12 86,76" fill="#E9D9BD" opacity="0.92" />
                  <polygon points="52,76 60,42 68,76" fill="#1B2B66" opacity="0.85" />
                  <line x1="60" y1="6" x2="60" y2="76" stroke="#1B2B66" strokeWidth="2" />
                </svg>

                {/* Glass of Tea with gentle Steam + Food Spread */}
                <div className="flex items-end gap-2">
                  <svg
                    viewBox="0 0 48 64"
                    className="h-14 w-10 shrink-0"
                    aria-hidden="true"
                  >
                    {/* Rising Steam */}
                    <path
                      d="M17,22 C14,16 20,12 17,6"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="tea-steam-path"
                    />
                    <path
                      d="M24,20 C27,14 21,10 24,4"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="tea-steam-path"
                    />
                    <path
                      d="M31,22 C28,16 34,12 31,6"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="tea-steam-path"
                    />
                    {/* Tea Glass */}
                    <polygon points="13,26 35,26 32,56 16,56" fill="rgba(255,255,255,0.6)" stroke="#1B2B66" strokeWidth="1.8" />
                    <polygon points="15,34 33,34 31,54 17,54" fill="#9E3B1B" />
                  </svg>
                  {/* Food plate */}
                  <svg viewBox="0 0 56 24" className="hidden h-6 w-14 sm:block" aria-hidden="true">
                    <ellipse cx="28" cy="17" rx="24" ry="5" fill="#FFFFFF" stroke="#1B2B66" strokeWidth="1.5" />
                    <circle cx="21" cy="13" r="4" fill="#F2B632" />
                    <circle cx="30" cy="12" r="4.5" fill="#C8352B" />
                    <circle cx="37" cy="14" r="3.5" fill="#1FA6A3" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Moving Boat crossing from Right to Left */}
            <div
              className="absolute bottom-[28%] left-1/2 z-10 w-36 -translate-x-1/2 sm:w-44"
              style={{
                transform: `translate3d(calc(-50% + ${boatX}%), ${
                  Math.sin(boatProgress * Math.PI * 3) * 4
                }px, 0)`,
              }}
            >
              <svg viewBox="0 0 200 110" className="h-auto w-full drop-shadow-md" aria-hidden="true">
                {/* Canopy poles & striped awning */}
                <line x1="48" y1="68" x2="54" y2="24" stroke="#1B2B66" strokeWidth="2.5" />
                <line x1="150" y1="68" x2="144" y2="24" stroke="#1B2B66" strokeWidth="2.5" />
                <path d="M46,26 Q100,14 152,26" stroke="#1F3FB8" strokeWidth="5" fill="none" />
                <path d="M52,25 L146,25 L142,35 L56,35 Z" fill="#FFFFFF" opacity="0.9" />
                {/* Egyptian flag accent */}
                <line x1="100" y1="20" x2="100" y2="4" stroke="#1B2B66" strokeWidth="2" />
                <rect x="84" y="4" width="16" height="4" fill="#C8352B" />
                <rect x="84" y="8" width="16" height="4" fill="#FFFFFF" />
                <rect x="84" y="12" width="16" height="4" fill="#1B2B66" />
                {/* Boat hull */}
                <path
                  d="M22,68 L176,68 L156,92 L42,92 Z"
                  fill="#FFFFFF"
                  stroke="#1B2B66"
                  strokeWidth="2.5"
                />
                <path d="M32,80 L166,80" stroke="#1F3FB8" strokeWidth="4" />
                {/* Water wake */}
                <path
                  d="M168,94 Q182,92 194,96"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.85"
                />
              </svg>
            </div>

            {/* Foreground Waves (±8% parallax) */}
            <svg
              viewBox="0 0 1200 70"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-[116%] -ms-[8%]"
              style={{ transform: `translate3d(${fgParallaxX}%, 0, 0)` }}
            >
              <path
                d="M0,36 Q90,14 180,36 T360,36 T540,36 T720,36 T900,36 T1080,36 T1200,36 L1200,70 L0,70 Z"
                fill="rgba(255,255,255,0.22)"
              />
            </svg>
          </div>

          {/* Transparent Fact & TODO Bar */}
          <div className="mt-4 flex flex-col justify-between gap-2 text-xs text-[var(--ink-soft)] sm:flex-row sm:items-center">
            <span>{contentAr.island.confirmedBadge}</span>
            <span>{contentAr.island.todoNote}</span>
          </div>
        </div>
      </div>

      {/* Real Island & Boats Photography Grid */}
      <div
        ref={galleryRef}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <div className="sm:col-span-2 lg:col-span-1">
          <ArchPhotoFrame
            photo={contentAr.island.boatPhoto}
            isOpen={galleryInView}
            className="aspect-[4/4.5] w-full"
            imgClassName="scale-[1.22] origin-[50%_76%]"
          />
          <p className="mt-3 px-2 text-base font-bold text-[var(--ink)]">
            مراكب النزهة على شاطئ قارون
          </p>
        </div>

        {contentAr.island.gallery.map((item, idx) => (
          <div key={item.id} style={{ transitionDelay: `${(idx + 1) * 70}ms` }}>
            <ArchPhotoFrame
              photo={item}
              isOpen={galleryInView}
              className="aspect-[4/4.5] w-full"
              imgClassName="scale-[1.22] origin-[50%_68%]"
            />
            <p className="mt-3 px-2 text-base font-bold text-[var(--ink)]">
              {item.caption}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
