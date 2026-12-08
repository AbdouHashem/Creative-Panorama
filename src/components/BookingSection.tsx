import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Users,
  X,
} from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ArchPhotoFrame } from './ArchPhotoFrame';
import { RevealHeadline } from './RevealHeadline';

interface BookingSectionProps {
  selectedHall: string | null;
  onClearHall: () => void;
}

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const ARABIC_WEEKDAYS = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];

function formatDateAr(date: Date | null): string {
  if (!date) return 'اختر التاريخ';
  return `${date.getDate()} ${ARABIC_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedHall,
  onClearHall,
}) => {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [arrival, setArrival] = useState<Date>(() => addDays(today, 3));
  const [departure, setDeparture] = useState<Date>(() => addDays(today, 5));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(2);

  const [activeField, setActiveField] = useState<'arrival' | 'departure' | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<Date>(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const [isStamped, setIsStamped] = useState(false);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun
    const totalDays = new Date(year, month + 1, 0).getDate();

    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
    for (let d = 1; d <= totalDays; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [calendarMonth]);

  const handleDaySelect = (day: Date) => {
    if (day < today) return;

    if (activeField === 'arrival' || !activeField) {
      setArrival(day);
      if (departure <= day) {
        setDeparture(addDays(day, 1));
      }
      setActiveField('departure');
    } else {
      if (day <= arrival) {
        setArrival(day);
        setDeparture(addDays(day, 1));
      } else {
        setDeparture(day);
        setActiveField(null);
      }
    }
    setIsStamped(false);
  };

  const nights = Math.max(
    1,
    Math.round((departure.getTime() - arrival.getTime()) / (1000 * 60 * 60 * 24))
  );

  const whatsappMessage = useMemo(() => {
    const lines = [
      'أهلاً نيو بانوراما ريزورت، حابب أحجز رحلة:',
      `- الوصول: ${formatDateAr(arrival)}`,
      `- المغادرة: ${formatDateAr(departure)} (${nights} ليالي)`,
      `- الكبار: ${adults}`,
      `- الأطفال: ${children}`,
    ];
    if (selectedHall) {
      lines.push(`- استفسار عن قاعة: ${selectedHall}`);
    }
    return lines.join('\n');
  }, [arrival, departure, nights, adults, children, selectedHall]);

  const whatsappUrl = `https://wa.me/${contentAr.whatsappPlaceholderNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveField(null);
    setIsStamped(true);
  };

  return (
    <section
      id="booking"
      className="relative mx-auto max-w-[1280px] px-4 py-[clamp(80px,11vw,176px)] sm:px-8"
    >
      <div className="mb-12 max-w-[54ch] space-y-5">
        <p className="text-sm font-medium text-[var(--ink-soft)]">
          {contentAr.booking.moment}
        </p>
        <RevealHeadline
          text={contentAr.booking.headline}
          highlightWord={contentAr.booking.highlightWord}
          className="text-[var(--ink)]"
        />
        <p className="max-w-[50ch] leading-[1.7] text-[var(--ink-soft)]">
          {contentAr.booking.text}
        </p>
      </div>

      {/* 2-Column Balanced Grid: Family Arch + Boarding-Pass Ticket */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Family Arch Photo */}
        <div className="lg:col-span-5">
          <ArchPhotoFrame
            photo={contentAr.booking.image}
            className="h-full min-h-[380px] w-full"
            imgClassName="scale-[1.2] origin-[50%_58%]"
          />
        </div>

        {/* Boarding-Pass Ticket Card */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="relative flex h-full flex-col text-[var(--navy)] drop-shadow-[0_18px_38px_rgba(27,43,102,0.14)]"
          >
            {/* Ticket Top Body */}
            <div className="flex-1 rounded-t-[24px] bg-white px-6 pt-6 pb-6 sm:px-9 sm:pt-9">
              {/* Ticket Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
              <div>
                <p className="text-xs font-medium text-[var(--ink-soft)]">
                  بطاقة رحلتك إلى قارون
                </p>
                <h3 className="arabic-display mt-1 text-2xl font-bold text-[var(--navy)]">
                  نيو بانوراما ريزورت
                </h3>
              </div>

              <div className="tabular-nums text-end text-sm font-medium text-[var(--dome-blue)]">
                <span>{nights} ليالي</span>
              </div>
            </div>

            {selectedHall && (
              <div className="mb-5 flex items-center justify-between rounded-[16px] bg-[var(--sky-pale)]/55 px-4 py-3 text-sm text-[var(--navy)]">
                <span>
                  طلب عرض سعر مضاف للقاعة: <strong>{selectedHall}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearHall}
                  aria-label="إزالة القاعة المحددة"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white"
                >
                  <X className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Date Pickers */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  setActiveField((prev) => (prev === 'arrival' ? null : 'arrival'))
                }
                className={`flex min-h-[68px] flex-col items-start justify-center rounded-[16px] border px-4 py-3 text-start transition ${
                  activeField === 'arrival'
                    ? 'border-[var(--dome-blue)] bg-[var(--sky-pale)]/30'
                    : 'border-[var(--navy)]/20 bg-white hover:border-[var(--dome-blue)]/60'
                }`}
              >
                <span className="flex items-center gap-1.5 text-xs text-[var(--ink-soft)]">
                  <Calendar className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                  <span>تاريخ الوصول</span>
                </span>
                <span className="mt-1 tabular-nums text-base font-bold text-[var(--navy)]">
                  {formatDateAr(arrival)}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveField((prev) => (prev === 'departure' ? null : 'departure'))
                }
                className={`flex min-h-[68px] flex-col items-start justify-center rounded-[16px] border px-4 py-3 text-start transition ${
                  activeField === 'departure'
                    ? 'border-[var(--dome-blue)] bg-[var(--sky-pale)]/30'
                    : 'border-[var(--navy)]/20 bg-white hover:border-[var(--dome-blue)]/60'
                }`}
              >
                <span className="flex items-center gap-1.5 text-xs text-[var(--ink-soft)]">
                  <Calendar className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
                  <span>تاريخ المغادرة</span>
                </span>
                <span className="mt-1 tabular-nums text-base font-bold text-[var(--navy)]">
                  {formatDateAr(departure)}
                </span>
              </button>
            </div>

            {/* Custom Inline Arabic Calendar */}
            {activeField && (
              <div
                role="dialog"
                aria-label="اختيار التاريخ"
                className="mt-4 rounded-[16px] border border-[var(--navy)]/15 bg-[var(--sky-pale)]/25 p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setCalendarMonth(
                        new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1)
                      )
                    }
                    aria-label="الشهر السابق"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white"
                  >
                    <ChevronRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-bold text-[var(--navy)]">
                    {ARABIC_MONTHS[calendarMonth.getMonth()]} {calendarMonth.getFullYear()}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCalendarMonth(
                        new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1)
                      )
                    }
                    aria-label="الشهر التالي"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white"
                  >
                    <ChevronLeft className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-xs font-medium text-[var(--ink-soft)]">
                  {ARABIC_WEEKDAYS.map((wd) => (
                    <div key={wd} className="py-1">
                      {wd}
                    </div>
                  ))}
                </div>

                <div className="mt-1 grid grid-cols-7 gap-1">
                  {calendarDays.map((day, idx) => {
                    if (!day) return <div key={`empty-${idx}`} />;
                    const isPast = day < today;
                    const isStart = isSameDay(day, arrival);
                    const isEnd = isSameDay(day, departure);
                    const inRange = day > arrival && day < departure;

                    return (
                      <button
                        key={day.toISOString()}
                        type="button"
                        disabled={isPast}
                        onClick={() => handleDaySelect(day)}
                        className={`flex h-10 items-center justify-center rounded-xl tabular-nums text-sm font-medium transition ${
                          isStart || isEnd
                            ? 'bg-[var(--dome-blue)] text-white'
                            : inRange
                              ? 'bg-[var(--sky-pale)] text-[var(--navy)]'
                              : isPast
                                ? 'cursor-not-allowed opacity-30'
                                : 'hover:bg-white'
                        }`}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Guests Counters */}
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-[16px] border border-[var(--navy)]/20 px-4 py-3">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Users className="h-4 w-4 stroke-[1.75] text-[var(--dome-blue)]" aria-hidden="true" />
                  <span>الكبار</span>
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setAdults((v) => Math.max(1, v - 1))}
                    aria-label="تقليل عدد الكبار"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--navy)]/20 hover:bg-[var(--sky-pale)]/40"
                  >
                    <Minus className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center tabular-nums font-bold">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults((v) => Math.min(12, v + 1))}
                    aria-label="زيادة عدد الكبار"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--navy)]/20 hover:bg-[var(--sky-pale)]/40"
                  >
                    <Plus className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-[16px] border border-[var(--navy)]/20 px-4 py-3">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Users className="h-4 w-4 stroke-[1.75] text-[var(--turquoise)]" aria-hidden="true" />
                  <span>الأطفال</span>
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setChildren((v) => Math.max(0, v - 1))}
                    aria-label="تقليل عدد الأطفال"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--navy)]/20 hover:bg-[var(--sky-pale)]/40"
                  >
                    <Minus className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                  <span className="w-6 text-center tabular-nums font-bold">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren((v) => Math.min(10, v + 1))}
                    aria-label="زيادة عدد الأطفال"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--navy)]/20 hover:bg-[var(--sky-pale)]/40"
                  >
                    <Plus className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
            </div>

            {/* Perforated Boarding-Pass Seam with Centered Edge Cutouts */}
            <div
              aria-hidden="true"
              className="ticket-seam relative -my-px flex h-[28px] w-full items-center px-6 sm:px-9"
            >
              <div className="w-full border-t-2 border-dashed border-[#1B2B66]/20" />
            </div>

            {/* Ticket Bottom Stub & Submit Action */}
            <div className="rounded-b-[24px] bg-white px-6 pt-5 pb-6 sm:px-9 sm:pb-9">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="group inline-flex h-[56px] w-full items-center justify-center gap-3 rounded-full bg-[var(--dome-blue)] px-8 text-base font-medium text-white shadow-[var(--shadow-blue)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--navy)] sm:w-auto"
                >
                  <span>{contentAr.booking.cta}</span>
                  <ArrowLeft
                    className="h-5 w-5 stroke-[1.75] transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                </button>

                {isStamped && (
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--dome-blue)] px-4 py-1.5 text-sm font-bold text-[var(--dome-blue)] transition-transform duration-300">
                    <Check className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
                    <span>تذكرة الرحلة جاهزة</span>
                  </div>
                )}
              </div>

              {/* Stamped Result: Direct Prefilled WhatsApp Link + Demo Rooms Panel */}
              {isStamped && (
                <div className="mt-6 space-y-4 rounded-[16px] bg-[var(--sky-pale)]/35 p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <p className="text-sm font-medium text-[var(--navy)]">
                      تم تجهيز رسالة الحجز بتواريخك لإرسالها عبر واتساب (رقم تجريبي).
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#1B8A5A] px-5 text-sm font-medium text-white transition hover:opacity-90"
                    >
                      افتح واتساب الآن
                    </a>
                  </div>

                  {/* Mock Available Rooms Panel clearly labelled */}
                  <div className="border-t border-[var(--navy)]/10 pt-4">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <h4 className="arabic-display text-sm font-bold text-[var(--navy)]">
                        {contentAr.booking.mockRoomsTitle}
                      </h4>
                      <span className="text-xs text-[var(--ink-soft)]">
                        {contentAr.booking.mockRoomsNotice}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {contentAr.booking.mockRooms.map((room) => (
                        <div
                          key={room.id}
                          className="rounded-xl bg-white/85 p-3 text-xs text-[var(--navy)]"
                        >
                          <p className="font-bold">{room.name}</p>
                          <p className="mt-1 text-[var(--ink-soft)]">{room.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Closing line below in small type */}
      <p className="mt-10 text-center text-sm font-medium text-[var(--ink-soft)]">
        {contentAr.booking.closingLine}
      </p>
    </section>
  );
};
