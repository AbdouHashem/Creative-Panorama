import React from 'react';
import { MessageCircle } from 'lucide-react';
import { contentAr } from '../content/content.ar';

interface FloatingActionsProps {
  onQuickBook: () => void;
}

/**
 * Floating WhatsApp button (bottom-left in RTL) and compact mobile sticky "احجز" button.
 * Total mobile sticky height stays strictly well below 15% of viewport height.
 */
export const FloatingActions: React.FC<FloatingActionsProps> = ({ onQuickBook }) => {
  const waHref = `https://wa.me/${contentAr.whatsappPlaceholderNumber}?text=${encodeURIComponent(
    'أهلاً نيو بانوراما ريزورت، حابب أستفسر عن الحجز.'
  )}`;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex items-center justify-between px-4 sm:px-6">
      {/* On RTL, the visual right edge is inline-start, visual left edge is inline-end */}
      <button
        type="button"
        onClick={onQuickBook}
        className="pointer-events-auto inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--dome-blue)] px-6 text-sm font-medium text-white shadow-[var(--shadow-blue)] transition-transform duration-200 hover:-translate-y-0.5 md:hidden"
      >
        احجز
      </button>

      <div className="hidden md:block" />

      {/* Bottom-left in RTL (end edge) */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب (رقم تجريبي)"
        className="pointer-events-auto inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#1B8A5A] px-4 text-sm font-medium text-white shadow-[var(--shadow-blue)] transition-transform duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
        <span className="hidden sm:inline">واتساب</span>
      </a>
    </div>
  );
};
