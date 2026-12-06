import React, { useEffect, useRef, useState } from 'react';

interface RevealHeadlineProps {
  text: string;
  highlightWord?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  isHero?: boolean;
}

/**
 * Scroll-linked word reveal: words start at 25% opacity and fill to 100%
 * as they cross into view (right to left in RTL). Highlight words sit inside
 * a dome-blue rectangle that wipes in after the word appears.
 */
export const RevealHeadline: React.FC<RevealHeadlineProps> = ({
  text,
  highlightWord,
  as: Tag = 'h2',
  className = '',
  isHero = false,
}) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const [revealed, setRevealed] = useState(isHero);

  useEffect(() => {
    if (isHero) {
      const id = window.setTimeout(() => setRevealed(true), 120);
      return () => window.clearTimeout(id);
    }

    const el = ref.current;
    if (!el) return;

    const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaReduced.matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isHero]);

  const words = text.split(' ');

  return (
    <Tag
      ref={ref}
      className={`arabic-display text-balance leading-[1.15] font-extrabold ${className}`}
      style={{ fontSize: 'var(--text-section)' }}
    >
      {words.map((word, index) => {
        const cleanWord = word.replace(/[،.]/g, '');
        const isHighlight = highlightWord && cleanWord === highlightWord;
        const punctuation = word.slice(cleanWord.length);

        return (
          <React.Fragment key={`${word}-${index}`}>
            <span
              className="inline-block transition-opacity duration-700 ease-[var(--ease-entrance)]"
              style={{
                opacity: revealed ? 1 : 0.25,
                transitionDelay: `${index * 75}ms`,
              }}
            >
              {isHighlight ? (
                <>
                  <span
                    className={`highlight-wipe ${revealed ? 'is-revealed' : ''}`}
                  >
                    {cleanWord}
                  </span>
                  {punctuation}
                </>
              ) : (
                word
              )}
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </Tag>
  );
};
