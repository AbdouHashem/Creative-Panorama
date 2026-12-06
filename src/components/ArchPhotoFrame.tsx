import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { ResortPhoto } from '../content/content.ar';

interface ArchPhotoFrameProps {
  photo: ResortPhoto;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  isOpen?: boolean;
  children?: React.ReactNode;
}

/**
 * Architectural arch-masked photo slot.
 * Anchors object-position toward the lower portion by default so top logo watermarks
 * on social photos are cleanly cropped out when inside arch frames, leaving the
 * header logo as the only visible brand mark.
 */
export const ArchPhotoFrame: React.FC<ArchPhotoFrameProps> = ({
  photo,
  className = '',
  imgClassName = '',
  priority = false,
  isOpen = true,
  children,
}) => {
  const [hasError, setHasError] = useState(false);

  const showPlaceholder = photo.isPlaceholder || !photo.src || hasError;

  return (
    <div
      className={`arch-frame relative overflow-hidden bg-[var(--sky-pale)]/60 shadow-[var(--shadow-blue)] ${
        isOpen ? 'arch-door-reveal is-open' : 'arch-door-reveal'
      } ${className}`}
    >
      {showPlaceholder ? (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
          style={{
            background:
              'linear-gradient(180deg, var(--sky-top) 0%, var(--sky-bottom) 100%)',
          }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-t-full border border-[var(--navy)]/25 bg-[var(--white)]/50 text-[var(--navy)]">
            <ImageOff className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
          </div>
          <p className="max-w-[24ch] text-sm font-medium text-[var(--navy)]">
            {photo.placeholderLabel || photo.caption || 'مساحة صورة بانتظار العميل'}
          </p>
          <span className="text-xs text-[var(--navy)]/70">
            نفس نسبة العرض والارتفاع جاهزة للإضافة
          </span>
        </div>
      ) : (
        <img
          src={photo.src}
          alt={photo.alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          style={{ objectPosition: photo.objectPosition || '50% 72%' }}
          className={`h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-entrance)] ${imgClassName}`}
        />
      )}
      {children}
    </div>
  );
};
