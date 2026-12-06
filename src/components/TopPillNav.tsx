import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ResortLogo } from './ResortLogo';

interface TopPillNavProps {
  activeSection: string;
  isNight: boolean;
  onNavigate: (sectionId: string) => void;
}

export const TopPillNav: React.FC<TopPillNavProps> = ({
  activeSection,
  isNight,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-3">
        {/* Top-center logo sits above the nav on load */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleLink('hero');
          }}
          className="transition-opacity duration-300 hover:opacity-85"
          aria-label={contentAr.brandName}
        >
          <ResortLogo variant={isNight ? 'white' : 'blue'} className="h-11 w-auto sm:h-12" />
        </a>

        {/* Desktop Glass Pill Nav */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden items-center gap-1 rounded-full border border-white/40 bg-white/70 p-1.5 shadow-[var(--shadow-blue-soft)] backdrop-blur-[14px] md:flex"
        >
          {contentAr.nav.map((item) => {
            const isActive = activeSection === item.id;
            const isBook = item.id === 'booking';

            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.id);
                }}
                className={`relative rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  isBook
                    ? 'bg-[var(--dome-blue)] text-white hover:bg-[var(--navy)]'
                    : isActive
                      ? 'bg-[var(--sky-pale)] text-[var(--navy)] shadow-sm'
                      : 'text-[var(--navy)] hover:bg-[var(--sky-pale)]/60'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Compact Pill Trigger */}
        <div className="flex w-full items-center justify-between md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/40 bg-white/75 px-4 py-2 text-sm font-medium text-[var(--navy)] shadow-[var(--shadow-blue-soft)] backdrop-blur-[14px]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
            )}
            <span>القائمة</span>
          </button>

          <a
            href="#booking"
            onClick={(e) => {
              e.preventDefault();
              handleLink('booking');
            }}
            className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--dome-blue)] px-5 py-2 text-sm font-medium text-white shadow-[var(--shadow-blue-soft)]"
          >
            احجز
          </a>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <nav
            aria-label="قائمة الجوال"
            className="flex w-full flex-col gap-1 rounded-[24px] border border-white/40 bg-white/90 p-3 shadow-[var(--shadow-blue)] backdrop-blur-[14px] md:hidden"
          >
            {contentAr.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.id);
                  }}
                  className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--dome-blue)] text-white'
                      : 'text-[var(--navy)] hover:bg-[var(--sky-pale)]/50'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
};
