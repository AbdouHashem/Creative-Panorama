import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { contentAr } from '../content/content.ar';
import { ResortLogo } from './ResortLogo';

export const FooterSection: React.FC = () => {
  return (
    <footer className="border-t border-[var(--navy)]/12 bg-white/45 px-4 pt-12 pb-24 text-[var(--navy)] backdrop-blur-sm sm:px-8 md:pb-12">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="space-y-3">
          <ResortLogo variant="blue" className="h-11 w-auto" />
          <p className="text-sm font-medium text-[var(--ink-soft)]">
            {contentAr.footer.copyright}
          </p>
        </div>

        <div className="flex flex-col gap-3 text-sm text-[var(--navy)]">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.75] text-[var(--dome-blue)]" aria-hidden="true" />
            <span>{contentAr.footer.address}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 stroke-[1.75] text-[var(--dome-blue)]" aria-hidden="true" />
            <span dir="ltr">{contentAr.footer.phone}</span>
          </div>
          <div>
            <a
              href={contentAr.footer.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[var(--dome-blue)] underline underline-offset-4 hover:text-[var(--navy)]"
            >
              {contentAr.footer.facebookHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
