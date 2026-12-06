import React, { useState } from 'react';
import { ArrowLeft, Sparkles, MessageCircle } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ArchPhotoFrame } from './ArchPhotoFrame';
import { RevealHeadline } from './RevealHeadline';

interface WeddingsSectionProps {
  onSelectHallQuote: (hallName: string) => void;
}

export const WeddingsSection: React.FC<WeddingsSectionProps> = ({
  onSelectHallQuote,
}) => {
  const [activeHallId, setActiveHallId] = useState<string>(contentAr.weddings.halls[0].id);
  const [secondaryView, setSecondaryView] = useState<Record<string, boolean>>({});
  const [lightsOn, setLightsOn] = useState<boolean>(true);

  const activeHall =
    contentAr.weddings.halls.find((h) => h.id === activeHallId) ||
    contentAr.weddings.halls[0];

  const toggleSecondary = (hallId: string) => {
    setSecondaryView((prev) => ({ ...prev, [hallId]: !prev[hallId] }));
  };

  const whatsappHallHref = `https://wa.me/${contentAr.whatsappPlaceholderNumber}?text=${encodeURIComponent(
    `أهلاً نيو بانوراما ريزورت، حابب أطلب عرض سعر لقاعة: ${activeHall.name}`
  )}`;

  return (
    <section
      id="weddings"
      className="relative mx-auto max-w-[1280px] px-4 py-[clamp(80px,11vw,176px)] sm:px-8"
    >
      {/* Header */}
      <div className="mb-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[54ch] space-y-5">
          <p className="text-sm font-medium text-[var(--ink-soft)]">
            {contentAr.weddings.moment}
          </p>
          <RevealHeadline
            text={contentAr.weddings.headline}
            highlightWord={contentAr.weddings.highlightWord}
            className="text-[var(--ink)]"
          />
          <p className="max-w-[50ch] leading-[1.7] text-[var(--ink-soft)]">
            {contentAr.weddings.text}
          </p>
          <p className="text-xs text-[var(--ink-soft)]">
            {contentAr.weddings.provisionalNote}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectHallQuote(activeHall.name)}
            className="group inline-flex h-[56px] items-center gap-3 rounded-full bg-[var(--dome-blue)] px-8 text-base font-medium text-white shadow-[var(--shadow-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--navy)]"
          >
            <span>
              {contentAr.weddings.cta} ({activeHall.name})
            </span>
            <ArrowLeft
              className="h-5 w-5 stroke-[1.75] transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </button>

          <a
            href={whatsappHallHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-[56px] items-center gap-2 rounded-full border border-white/50 bg-white/15 px-6 text-sm font-medium text-[var(--ink)] backdrop-blur-sm transition hover:bg-white/25"
          >
            <MessageCircle className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            <span>واتساب مباشر</span>
          </a>
        </div>
      </div>

      {/* Three Arch-Shaped Doors (expanding active arch door, never a plain grid or slider) */}
      <div className="flex flex-col gap-5 md:h-[520px] md:flex-row md:items-stretch">
        {contentAr.weddings.halls.map((hall) => {
          const isActive = hall.id === activeHallId;
          const useAlt = Boolean(secondaryView[hall.id]) && 'secondaryImage' in hall && hall.secondaryImage;
          const photoToRender = useAlt && 'secondaryImage' in hall && hall.secondaryImage
            ? hall.secondaryImage
            : hall.primaryImage;

          return (
            <div
              key={hall.id}
              onMouseEnter={() => {
                setActiveHallId(hall.id);
                setLightsOn(true);
              }}
              className={`relative flex flex-col transition-all duration-700 ease-[var(--ease-entrance)] ${
                isActive ? 'md:flex-[2.4]' : 'md:flex-[0.9] opacity-85 hover:opacity-100'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveHallId(hall.id)}
                aria-pressed={isActive}
                className="group relative h-[380px] w-full text-start focus-visible:ring-4 md:h-full"
              >
                <ArchPhotoFrame
                  photo={photoToRender}
                  isOpen={isActive}
                  className="h-full w-full"
                  imgClassName={`scale-[1.2] origin-[50%_62%] transition-all duration-700 ${
                    isActive && lightsOn ? 'brightness-[1.08]' : 'brightness-[0.82]'
                  }`}
                >
                  {/* Hall-specific Lighting Reveal when Door Opens */}
                  {isActive && lightsOn && hall.lightMode === 'chandelier' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 28%, rgba(242, 182, 50, 0.42) 0%, rgba(242, 182, 50, 0.12) 38%, transparent 72%)',
                      }}
                    />
                  )}

                  {isActive && lightsOn && hall.lightMode === 'stage-lights' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 42%, rgba(242, 182, 50, 0.34) 0%, rgba(31, 63, 184, 0.22) 45%, transparent 78%)',
                      }}
                    />
                  )}

                  {isActive && lightsOn && hall.lightMode === 'pool-glow' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity duration-700"
                      style={{
                        background:
                          'radial-gradient(circle at 50% 65%, rgba(31, 166, 163, 0.32) 0%, transparent 65%)',
                      }}
                    />
                  )}

                  {/* Contrast Scrim & Hall Info */}
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1B45]/95 via-[#0F1B45]/60 to-transparent p-6 pt-16 text-white">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <h3 className="arabic-display text-2xl font-bold sm:text-3xl">{hall.name}</h3>
                        {isActive && (
                          <p className="mt-1 max-w-[42ch] text-sm text-white/90">
                            {hall.subtitle}
                          </p>
                        )}
                        <p className="mt-2 text-xs text-white/75">{hall.capacity}</p>
                      </div>

                      {isActive && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--sun)]">
                          <Sparkles className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                          <span>الإضاءة مفعّلة</span>
                        </span>
                      )}
                    </div>
                  </div>
                </ArchPhotoFrame>
              </button>

              {/* Optional secondary angle toggle when hall has 2 photos */}
              {isActive && 'secondaryImage' in hall && hall.secondaryImage && (
                <div className="mt-3 flex items-center justify-between gap-3 px-1">
                  <button
                    type="button"
                    onClick={() => toggleSecondary(hall.id)}
                    className="text-xs font-medium text-[var(--ink)] underline underline-offset-4 hover:opacity-80"
                  >
                    {useAlt ? 'العودة للمشهد الواسع' : 'شوف زاوية تانية من القاعة'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightsOn((prev) => !prev)}
                    className="text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--ink)]"
                  >
                    {lightsOn ? 'تهدئة الأنوار' : 'تشغيل الأنوار'}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
