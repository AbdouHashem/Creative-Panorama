export interface DayStop {
  progress: number;
  momentAr: string;
  momentEn: string;
  skyTop: string;
  skyBottom: string;
  ink: string;
  inkSoft: string;
  isNight: boolean;
  scrimOpacity: number;
}

export const DAY_STOPS: DayStop[] = [
  {
    progress: 0.0,
    momentAr: 'الفجر',
    momentEn: 'Dawn',
    skyTop: '#F6D6C4',
    skyBottom: '#BCD7F0',
    ink: '#1B2B66',
    inkSoft: '#2E407D',
    isNight: false,
    scrimOpacity: 0,
  },
  {
    progress: 0.18,
    momentAr: 'الصبح',
    momentEn: 'Morning',
    skyTop: '#DCECFB',
    skyBottom: '#FFFFFF',
    ink: '#1B2B66',
    inkSoft: '#35488A',
    isNight: false,
    scrimOpacity: 0,
  },
  {
    progress: 0.4,
    momentAr: 'الضهر',
    momentEn: 'Noon',
    skyTop: '#7FB8EE',
    skyBottom: '#DBEEFF',
    ink: '#1B2B66',
    inkSoft: '#1E347A',
    isNight: false,
    scrimOpacity: 0,
  },
  {
    progress: 0.58,
    momentAr: 'العصر',
    momentEn: 'Afternoon',
    skyTop: '#F5E6C8',
    skyBottom: '#CFE3F7',
    ink: '#1B2B66',
    inkSoft: '#344785',
    isNight: false,
    scrimOpacity: 0,
  },
  {
    progress: 0.76,
    momentAr: 'الغروب',
    momentEn: 'Sunset',
    skyTop: '#F08A5D',
    skyBottom: '#5B4A9C',
    ink: '#FFFFFF',
    inkSoft: '#EAEFFE',
    isNight: true,
    scrimOpacity: 0.42,
  },
  {
    progress: 0.9,
    momentAr: 'السهرة',
    momentEn: 'Evening',
    skyTop: '#1B2B66',
    skyBottom: '#0F1B45',
    ink: '#FFFFFF',
    inkSoft: '#D7E3FC',
    isNight: true,
    scrimOpacity: 0.12,
  },
  {
    progress: 1.0,
    momentAr: 'صباح جديد',
    momentEn: 'Next Morning',
    skyTop: '#DCECFB',
    skyBottom: '#FFFFFF',
    ink: '#1B2B66',
    inkSoft: '#35488A',
    isNight: false,
    scrimOpacity: 0,
  },
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function lerpColor(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}

export interface DayCycleSnapshot {
  progress: number;
  momentAr: string;
  skyTop: string;
  skyBottom: string;
  ink: string;
  inkSoft: string;
  isNight: boolean;
  scrimOpacity: number;
}

export function computeDayCycleAt(rawProgress: number): DayCycleSnapshot {
  const progress = Math.max(0, Math.min(1, rawProgress));

  let lower = DAY_STOPS[0];
  let upper = DAY_STOPS[DAY_STOPS.length - 1];

  for (let i = 0; i < DAY_STOPS.length - 1; i++) {
    if (progress >= DAY_STOPS[i].progress && progress <= DAY_STOPS[i + 1].progress) {
      lower = DAY_STOPS[i];
      upper = DAY_STOPS[i + 1];
      break;
    }
  }

  const span = upper.progress - lower.progress || 1;
  const localT = (progress - lower.progress) / span;

  const skyTop = lerpColor(lower.skyTop, upper.skyTop, localT);
  const skyBottom = lerpColor(lower.skyBottom, upper.skyBottom, localT);
  const scrimOpacity = lower.scrimOpacity + (upper.scrimOpacity - lower.scrimOpacity) * localT;

  // Flip to inverse white text during the sunset-to-evening band (0.67 .. 0.945)
  const isNight = progress >= 0.67 && progress <= 0.945;
  const ink = isNight ? '#FFFFFF' : '#1B2B66';
  const inkSoft = isNight ? 'rgba(255, 255, 255, 0.86)' : '#253978';

  const activeStop = localT < 0.5 ? lower : upper;

  return {
    progress,
    momentAr: activeStop.momentAr,
    skyTop,
    skyBottom,
    ink,
    inkSoft,
    isNight,
    scrimOpacity,
  };
}

export function initDayCycle(onUpdate?: (snapshot: DayCycleSnapshot) => void): () => void {
  const root = document.documentElement;
  const mediaReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = 0;

  const applySnapshot = (snap: DayCycleSnapshot) => {
    root.style.setProperty('--sky-top', snap.skyTop);
    root.style.setProperty('--sky-bottom', snap.skyBottom);
    root.style.setProperty('--ink', snap.ink);
    root.style.setProperty('--ink-soft', snap.inkSoft);
    root.style.setProperty('--sky-scrim-opacity', snap.scrimOpacity.toFixed(3));
    root.style.setProperty('--day-progress', snap.progress.toFixed(4));
    root.dataset.dayNight = snap.isNight ? 'night' : 'day';
    onUpdate?.(snap);
  };

  const updateFromScroll = () => {
    rafId = 0;
    if (mediaReduced.matches) {
      applySnapshot(computeDayCycleAt(0));
      return;
    }
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = window.scrollY / maxScroll;
    applySnapshot(computeDayCycleAt(progress));
  };

  const onScroll = () => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateFromScroll);
    }
  };

  // Initial sync
  updateFromScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  mediaReduced.addEventListener('change', updateFromScroll);

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    mediaReduced.removeEventListener('change', updateFromScroll);
  };
}
