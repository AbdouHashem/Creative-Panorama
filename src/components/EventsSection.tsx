import React, { useState } from 'react';
import { ArrowLeft, RotateCw, CalendarDays } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { RevealHeadline } from './RevealHeadline';

export const EventsSection: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="events"
      className="relative mx-auto max-w-[1280px] overflow-hidden px-4 py-[clamp(80px,11vw,176px)] sm:px-8"
    >
      {/* Evening aerial backdrop blended gently behind the evening sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-12 bottom-12 -z-10 overflow-hidden rounded-[36px] opacity-20"
      >
        <img
          src={contentAr.events.backdrop.src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full scale-[1.2] object-cover object-[50%_78%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B2B66]/70 via-[#0F1B45]/55 to-[#0F1B45]/95" />
      </div>

      {/* Header */}
      <div className="mb-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[54ch] space-y-5">
          <p className="text-sm font-medium text-[var(--ink-soft)]">
            {contentAr.events.moment}
          </p>
          <RevealHeadline
            text={contentAr.events.headline}
            highlightWord={contentAr.events.highlightWord}
            className="text-[var(--ink)]"
          />
          <p className="max-w-[50ch] leading-[1.7] text-[var(--ink-soft)]">
            {contentAr.events.text}
          </p>
        </div>

        <button
          type="button"
          onClick={scrollToBooking}
          className="group inline-flex h-[56px] items-center gap-3 rounded-full bg-[var(--dome-blue)] px-8 text-base font-medium text-white shadow-[var(--shadow-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[var(--navy)]"
        >
          <span>{contentAr.events.cta}</span>
          <ArrowLeft
            className="h-5 w-5 stroke-[1.75] transition-transform duration-200 group-hover:-translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* 3 Interactive Flip Event Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {contentAr.events.cards.map((ev) => {
          const isFlipped = Boolean(flippedIds[ev.id]);
          return (
            <div key={ev.id} className="flip-perspective h-[360px]">
              <button
                type="button"
                data-flipped={isFlipped}
                aria-pressed={isFlipped}
                onClick={() => toggleFlip(ev.id)}
                className="flip-card h-full w-full text-start focus-visible:rounded-[24px]"
              >
                <div className="flip-inner">
                  {/* Front Face */}
                  <div className="flip-face flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/20 bg-gradient-to-b from-[#28429A]/90 to-[#0F1B45]/95 p-6 text-white shadow-[var(--shadow-blue)]">
                    {/* Arch Placeholder Image Slot */}
                    <div
                      className="arch-frame flex h-44 w-full flex-col items-center justify-center border border-white/15 px-4 text-center"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(127, 184, 238, 0.22) 0%, rgba(27, 43, 102, 0.65) 100%)',
                      }}
                    >
                      <CalendarDays className="mb-2 h-7 w-7 stroke-[1.75] text-[var(--sun)]" aria-hidden="true" />
                      <span className="text-xs font-medium text-white/85">
                        {ev.slotLabel}
                      </span>
                    </div>

                    <div className="mt-4 space-y-1.5">
                      <h3 className="arabic-display text-xl font-bold">{ev.title}</h3>
                      <p className="text-sm text-white/75">{ev.date}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs text-white/70">
                      <span>{ev.shortHint}</span>
                      <RotateCw className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Back Face */}
                  <div className="flip-face flip-face-back flex flex-col justify-between rounded-[24px] border border-white/30 bg-[#1B2B66] p-7 text-white shadow-[var(--shadow-blue)]">
                    <div className="space-y-4">
                      <p className="text-xs font-medium text-[var(--sun)]">{ev.date}</p>
                      <h3 className="arabic-display text-2xl font-bold">{ev.title}</h3>
                      <p className="leading-[1.75] text-white/90">{ev.details}</p>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-white/75">
                      <span>اضغط للعودة</span>
                      <RotateCw className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
