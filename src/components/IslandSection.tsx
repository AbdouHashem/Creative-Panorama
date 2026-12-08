import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Compass } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ArchPhotoFrame } from './ArchPhotoFrame';
import { RevealHeadline } from './RevealHeadline';

type JourneyStage = 0 | 1 | 2;

export const IslandSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [boatProgress, setBoatProgress] = useState(0);
  const [manualStage, setManualStage] = useState<JourneyStage | null>(null);
  const [galleryInView, setGalleryInView] = useState(false);

  // Scroll-linked boat trip progress inside the sticky track
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setBoatProgress(0.85);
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
      if (clamped > 0.04 && clamped < 0.96) {
        setManualStage(null);
      }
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

  const effectiveProgress =
    manualStage === 0
      ? 0.15
      : manualStage === 1
        ? 0.5
        : manualStage === 2
          ? 0.92
          : boatProgress;

  const activeStage: JourneyStage =
    effectiveProgress < 0.34 ? 0 : effectiveProgress < 0.68 ? 1 : 2;

  const boatOffsetX = (0.5 - effectiveProgress) * 18;
  const lakePanX = (effectiveProgress - 0.5) * 6;
  const landed = effectiveProgress >= 0.68;

  const { journeyScenes } = contentAr.island;

  const stages: { id: JourneyStage; label: string }[] = [
    { id: 0, label: '١. على الشاطئ' },
    { id: 1, label: '٢. عبور قارون' },
    { id: 2, label: '٣. الشاي على الجزيرة' },
  ];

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

      {/* Pinned Photographic Crossing & Island Arrival Sequence */}
      <div ref={trackRef} className="relative mb-16 md:min-h-[160vh]">
        <div className="sticky top-24 overflow-hidden rounded-[24px] border border-white/50 bg-white/45 p-5 shadow-[var(--shadow-blue)] backdrop-blur-md sm:p-8">
          {/* Top Stage Header & Interactive Step Controls */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-[var(--navy)]">
              <Compass className="h-4 w-4 stroke-[1.75] text-[var(--dome-blue)]" aria-hidden="true" />
              <span>{contentAr.island.scrollPrompt}</span>
            </span>

            <div role="tablist" aria-label="مراحل رحلة الجزيرة" className="flex flex-wrap gap-1.5">
              {stages.map((st) => {
                const isCurrent = activeStage === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    onClick={() => setManualStage(st.id)}
                    className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      isCurrent
                        ? 'bg-[var(--navy)] text-white'
                        : 'bg-white/70 text-[var(--navy)] hover:bg-white'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cinematic Arch Stage */}
          <div className="relative h-[340px] w-full overflow-hidden rounded-t-[200px] rounded-b-[18px] bg-[var(--navy)] shadow-[var(--shadow-blue)] sm:h-[440px]">
            {/* Layer 1: Wide Lake Qarun Afternoon Panorama */}
            <img
              src={journeyScenes.lake.src}
              alt={journeyScenes.lake.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              style={{
                transform: `scale(1.08) translate3d(${lakePanX}%, 0, 0)`,
                opacity: landed ? 0.25 : 1,
              }}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
            />

            {/* Layer 2: Boat Crossing Card Gliding Right-to-Left */}
            <div
              style={{
                transform: `translate3d(${boatOffsetX}%, 0, 0) scale(${
                  activeStage === 1 ? 1 : 0.94
                })`,
                opacity: landed ? 0 : activeStage === 1 ? 1 : 0.88,
              }}
              className="absolute inset-4 flex items-center justify-center transition-all duration-700 ease-[var(--ease-entrance)] sm:inset-8"
            >
              <div className="arch-frame relative h-full w-full max-w-[680px] overflow-hidden border border-white/40 shadow-[var(--shadow-blue)]">
                <img
                  src={journeyScenes.boat.src}
                  alt={journeyScenes.boat.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1B45]/80 via-[#0F1B45]/25 to-transparent px-6 pt-10 pb-4 text-white">
                  <p className="text-sm font-medium">
                    {activeStage === 0
                      ? 'المركب بيتحرك من شاطئ المنتجع باتجاه الجزيرة'
                      : 'في قلب بحيرة قارون — الطريق للجزيرة'}
                  </p>
                </div>
              </div>
            </div>

            {/* Layer 3: Island Arrival — Real Tea & Bedouin Camp Scene with Soft Steam */}
            <div
              style={{
                clipPath: landed
                  ? 'inset(0% 0% 0% 0% round 200px 200px 18px 18px)'
                  : 'inset(100% 20% 0% 20% round 200px 200px 18px 18px)',
                opacity: landed ? 1 : 0,
              }}
              className="absolute inset-0 transition-all duration-900 ease-[var(--ease-entrance)]"
            >
              <img
                src={journeyScenes.tea.src}
                alt={journeyScenes.tea.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />

              {/* Subtle animated steam wisps drifting gently above the tea glass */}
              <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[38%] left-[31%] h-24 w-24 opacity-60 sm:left-[33%]"
              >
                <path
                  d="M42,92 C36,72 48,54 40,32"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="tea-steam-path"
                />
                <path
                  d="M58,96 C64,74 52,54 60,30"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="tea-steam-path"
                />
                <path
                  d="M72,90 C68,70 78,52 70,34"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="tea-steam-path"
                />
              </svg>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1B45]/85 via-[#0F1B45]/35 to-transparent px-6 pt-12 pb-5 text-white">
                <p className="text-base font-medium">
                  وصلنا الجزيرة: خيمة، وأكل، وكوباية شاي على الرمل
                </p>
              </div>
            </div>
          </div>

          {/* Subtle Progress Bar */}
          <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-[var(--navy)]/12">
            <div
              className="h-full rounded-full bg-[var(--dome-blue)] transition-all duration-300"
              style={{ width: `${Math.max(8, Math.round(effectiveProgress * 100))}%` }}
            />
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
