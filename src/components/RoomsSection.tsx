import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ArchPhotoFrame } from './ArchPhotoFrame';
import { RevealHeadline } from './RevealHeadline';

export const RoomsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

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
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const focusCard = (index: number) => {
    const clamped = Math.max(0, Math.min(contentAr.rooms.cards.length - 1, index));
    setActiveIndex(clamped);
    const container = stripRef.current;
    const child = container?.children[clamped] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const handleStripScroll = () => {
    const container = stripRef.current;
    if (!container) return;
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    let closestIdx = 0;
    let minDistance = Infinity;

    Array.from(container.children).forEach((child, idx) => {
      const rect = (child as HTMLElement).getBoundingClientRect();
      const childCenter = rect.left + rect.width / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !stripRef.current) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragScrollLeft.current = stripRef.current.scrollLeft;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !stripRef.current) return;
    const delta = e.clientX - dragStartX.current;
    stripRef.current.scrollLeft = dragScrollLeft.current - delta;
  };

  const onPointerUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="rooms"
      ref={sectionRef}
      className="relative mx-auto max-w-[1280px] px-4 py-[clamp(80px,11vw,176px)] sm:px-8"
    >
      {/* Header Copy */}
      <div className="mb-12 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-[54ch] space-y-5">
          <p className="text-sm font-medium text-[var(--ink-soft)]">
            {contentAr.rooms.moment}
          </p>
          <RevealHeadline
            text={contentAr.rooms.headline}
            highlightWord={contentAr.rooms.highlightWord}
            className="text-[var(--ink)]"
          />
          <p className="max-w-[50ch] leading-[1.7] text-[var(--ink-soft)]">
            {contentAr.rooms.text}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => focusCard((activeIndex + 1) % contentAr.rooms.cards.length)}
            className="group inline-flex h-[56px] items-center gap-3 rounded-full bg-[var(--dome-blue)] px-8 text-base font-medium text-white shadow-[var(--shadow-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--navy)]"
          >
            <span>{contentAr.rooms.cta}</span>
            <ArrowLeft
              className="h-5 w-5 stroke-[1.75] transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => focusCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="الغرفة السابقة"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--dome-blue)]/35 bg-white/70 text-[var(--navy)] transition hover:bg-white disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => focusCard(activeIndex + 1)}
              disabled={activeIndex === contentAr.rooms.cards.length - 1}
              aria-label="الغرفة التالية"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--dome-blue)]/35 bg-white/70 text-[var(--navy)] transition hover:bg-white disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Snapping Strip of Arch-Framed Room Cards */}
      <div
        ref={stripRef}
        onScroll={handleStripScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        role="region"
        aria-label="معرض الغرف والإفطار"
        className={`no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pt-4 pb-8 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {contentAr.rooms.cards.map((card, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => focusCard(idx)}
              style={{ transitionDelay: `${idx * 65}ms` }}
              className={`group flex w-[78vw] max-w-[340px] shrink-0 snap-center flex-col text-start transition-all duration-500 ease-[var(--ease-entrance)] sm:w-[320px] ${
                isActive
                  ? 'scale-[1.04] opacity-100'
                  : 'scale-[0.96] opacity-75 hover:opacity-95'
              }`}
            >
              <ArchPhotoFrame
                photo={card}
                isOpen={inView}
                className="aspect-[4/4.6] w-full"
                imgClassName="scale-[1.22] origin-[50%_62%] group-hover:scale-[1.26]"
              />
              <div className="mt-4 flex items-baseline justify-between gap-3 px-2">
                <span className="text-base font-bold text-[var(--ink)]">
                  {card.caption}
                </span>
                <span className="tabular-nums text-sm text-[var(--ink-soft)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
