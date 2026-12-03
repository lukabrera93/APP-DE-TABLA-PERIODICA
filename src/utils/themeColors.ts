import { ChemicalElement, ColorOverlayMode, ElementBlock, ElementCategory } from '../types/chemistry';

export interface CategoryStyle {
  cellBg: string;
  cellBorder: string;
  accentDot: string;
  swatchHex: string;
}

export const BLOCK_STYLES: Record<ElementBlock, CategoryStyle> = {
  s: {
    cellBg: 'bg-rose-50/90 dark:bg-rose-950/35',
    cellBorder: 'border-rose-200 dark:border-rose-800/60',
    accentDot: 'bg-rose-500',
    swatchHex: '#E11D48',
  },
  p: {
    cellBg: 'bg-amber-50/90 dark:bg-amber-950/35',
    cellBorder: 'border-amber-200 dark:border-amber-800/60',
    accentDot: 'bg-amber-500',
    swatchHex: '#D97706',
  },
  d: {
    cellBg: 'bg-sky-50/85 dark:bg-sky-950/30',
    cellBorder: 'border-sky-200 dark:border-sky-800/55',
    accentDot: 'bg-sky-500',
    swatchHex: '#0284C7',
  },
  f: {
    cellBg: 'bg-violet-50/85 dark:bg-violet-950/35',
    cellBorder: 'border-violet-200 dark:border-violet-800/55',
    accentDot: 'bg-violet-500',
    swatchHex: '#7C3AED',
  },
};

export const CATEGORY_STYLES: Record<ElementCategory, CategoryStyle> = {
  'alkali-metal': {
    cellBg: 'bg-rose-50/90 dark:bg-rose-950/35',
    cellBorder: 'border-rose-200 dark:border-rose-800/60',
    accentDot: 'bg-rose-500',
    swatchHex: '#E11D48',
  },
  'alkaline-earth': {
    cellBg: 'bg-amber-50/90 dark:bg-amber-950/35',
    cellBorder: 'border-amber-200 dark:border-amber-800/60',
    accentDot: 'bg-amber-500',
    swatchHex: '#D97706',
  },
  'transition-metal': {
    cellBg: 'bg-sky-50/80 dark:bg-sky-950/30',
    cellBorder: 'border-sky-200 dark:border-sky-800/50',
    accentDot: 'bg-sky-500',
    swatchHex: '#0284C7',
  },
  'post-transition': {
    cellBg: 'bg-teal-50/85 dark:bg-teal-950/30',
    cellBorder: 'border-teal-200 dark:border-teal-800/55',
    accentDot: 'bg-teal-500',
    swatchHex: '#0D9488',
  },
  metalloid: {
    cellBg: 'bg-emerald-50/85 dark:bg-emerald-950/30',
    cellBorder: 'border-emerald-200 dark:border-emerald-800/55',
    accentDot: 'bg-emerald-500',
    swatchHex: '#059669',
  },
  'reactive-nonmetal': {
    cellBg: 'bg-indigo-50/85 dark:bg-indigo-950/35',
    cellBorder: 'border-indigo-200 dark:border-indigo-800/55',
    accentDot: 'bg-indigo-500',
    swatchHex: '#4F46E5',
  },
  'noble-gas': {
    cellBg: 'bg-cyan-50/90 dark:bg-cyan-950/35',
    cellBorder: 'border-cyan-200 dark:border-cyan-800/60',
    accentDot: 'bg-cyan-500',
    swatchHex: '#0891B2',
  },
  lanthanide: {
    cellBg: 'bg-violet-50/85 dark:bg-violet-950/35',
    cellBorder: 'border-violet-200 dark:border-violet-800/55',
    accentDot: 'bg-violet-500',
    swatchHex: '#7C3AED',
  },
  actinide: {
    cellBg: 'bg-fuchsia-50/85 dark:bg-fuchsia-950/35',
    cellBorder: 'border-fuchsia-200 dark:border-fuchsia-800/55',
    accentDot: 'bg-fuchsia-500',
    swatchHex: '#C026D3',
  },
  unknown: {
    cellBg: 'bg-slate-100/90 dark:bg-slate-800/50',
    cellBorder: 'border-slate-300 dark:border-slate-700',
    accentDot: 'bg-slate-400',
    swatchHex: '#64748B',
  },
};

export function getOverlayHeatStyle(
  el: ChemicalElement,
  mode: ColorOverlayMode,
  isDark: boolean
): { backgroundColor?: string; borderColor?: string } {
  if (mode === 'category' || mode === 'block') return {};

  let t: number | null = null;
  if (mode === 'electronegativity' && el.electronegativity !== null) {
    t = Math.min(1, Math.max(0, (el.electronegativity - 0.7) / 3.3));
  } else if (mode === 'atomic-radius' && el.atomicRadiusPm !== null) {
    t = Math.min(1, Math.max(0, (el.atomicRadiusPm - 30) / 270));
  } else if (mode === 'ionization' && el.ionizationEnergyEV !== null) {
    t = Math.min(1, Math.max(0, (el.ionizationEnergyEV - 3.8) / 20.8));
  }

  if (t === null) {
    return {
      backgroundColor: isDark ? 'rgba(30, 41, 59, 0.45)' : 'rgba(241, 245, 249, 0.8)',
      borderColor: isDark ? 'rgba(51, 65, 85, 0.6)' : 'rgba(203, 213, 225, 0.9)',
    };
  }

  // Calibrated scientific Cyan -> Cobalt -> Amber scale
  const hue = mode === 'atomic-radius' ? 195 - t * 155 : 205 - t * 170;
  const alpha = isDark ? 0.24 + t * 0.28 : 0.14 + t * 0.30;
  const borderAlpha = isDark ? 0.45 + t * 0.3 : 0.35 + t * 0.35;

  return {
    backgroundColor: `hsla(${hue}, 82%, ${isDark ? 48 : 52}%, ${alpha})`,
    borderColor: `hsla(${hue}, 78%, ${isDark ? 58 : 44}%, ${borderAlpha})`,
  };
}
