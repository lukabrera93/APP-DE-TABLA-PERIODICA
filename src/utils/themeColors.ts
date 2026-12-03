import { ChemicalElement, ColorOverlayMode, ElementBlock, ElementCategory } from '../types/chemistry';

export interface CategoryStyle {
  cellBg: string;
  cellBorder: string;
  cellText: string;
  cellSubText: string;
  accentDot: string;
  swatchHex: string;
}

export const BLOCK_STYLES: Record<ElementBlock, CategoryStyle> = {
  s: {
    cellBg: 'bg-rose-600 dark:bg-rose-600',
    cellBorder: 'border-rose-700 dark:border-rose-500',
    cellText: 'text-white',
    cellSubText: 'text-rose-100',
    accentDot: 'bg-rose-600',
    swatchHex: '#E11D48',
  },
  p: {
    cellBg: 'bg-amber-700 dark:bg-amber-600',
    cellBorder: 'border-amber-800 dark:border-amber-500',
    cellText: 'text-white',
    cellSubText: 'text-amber-100',
    accentDot: 'bg-amber-600',
    swatchHex: '#B45309',
  },
  d: {
    cellBg: 'bg-blue-600 dark:bg-blue-600',
    cellBorder: 'border-blue-700 dark:border-blue-500',
    cellText: 'text-white',
    cellSubText: 'text-blue-100',
    accentDot: 'bg-blue-600',
    swatchHex: '#2563EB',
  },
  f: {
    cellBg: 'bg-violet-600 dark:bg-violet-600',
    cellBorder: 'border-violet-700 dark:border-violet-500',
    cellText: 'text-white',
    cellSubText: 'text-violet-100',
    accentDot: 'bg-violet-600',
    swatchHex: '#7C3AED',
  },
};

export const CATEGORY_STYLES: Record<ElementCategory, CategoryStyle> = {
  'alkali-metal': {
    cellBg: 'bg-red-600 dark:bg-red-600',
    cellBorder: 'border-red-700 dark:border-red-500',
    cellText: 'text-white',
    cellSubText: 'text-red-100',
    accentDot: 'bg-red-600',
    swatchHex: '#DC2626',
  },
  'alkaline-earth': {
    cellBg: 'bg-orange-700 dark:bg-orange-600',
    cellBorder: 'border-orange-800 dark:border-orange-500',
    cellText: 'text-white',
    cellSubText: 'text-orange-100',
    accentDot: 'bg-orange-600',
    swatchHex: '#C2410C',
  },
  'transition-metal': {
    cellBg: 'bg-blue-600 dark:bg-blue-600',
    cellBorder: 'border-blue-700 dark:border-blue-500',
    cellText: 'text-white',
    cellSubText: 'text-blue-100',
    accentDot: 'bg-blue-600',
    swatchHex: '#2563EB',
  },
  'post-transition': {
    cellBg: 'bg-teal-700 dark:bg-teal-600',
    cellBorder: 'border-teal-800 dark:border-teal-500',
    cellText: 'text-white',
    cellSubText: 'text-teal-100',
    accentDot: 'bg-teal-600',
    swatchHex: '#0F766E',
  },
  metalloid: {
    cellBg: 'bg-lime-700 dark:bg-lime-700',
    cellBorder: 'border-lime-800 dark:border-lime-600',
    cellText: 'text-white',
    cellSubText: 'text-lime-100',
    accentDot: 'bg-lime-700',
    swatchHex: '#4D7C0F',
  },
  'reactive-nonmetal': {
    cellBg: 'bg-indigo-600 dark:bg-indigo-600',
    cellBorder: 'border-indigo-700 dark:border-indigo-500',
    cellText: 'text-white',
    cellSubText: 'text-indigo-100',
    accentDot: 'bg-indigo-600',
    swatchHex: '#4F46E5',
  },
  'noble-gas': {
    cellBg: 'bg-cyan-700 dark:bg-cyan-600',
    cellBorder: 'border-cyan-800 dark:border-cyan-500',
    cellText: 'text-white',
    cellSubText: 'text-cyan-100',
    accentDot: 'bg-cyan-700',
    swatchHex: '#0E7490',
  },
  lanthanide: {
    cellBg: 'bg-violet-600 dark:bg-violet-600',
    cellBorder: 'border-violet-700 dark:border-violet-500',
    cellText: 'text-white',
    cellSubText: 'text-violet-100',
    accentDot: 'bg-violet-600',
    swatchHex: '#7C3AED',
  },
  actinide: {
    cellBg: 'bg-pink-700 dark:bg-pink-600',
    cellBorder: 'border-pink-800 dark:border-pink-500',
    cellText: 'text-white',
    cellSubText: 'text-pink-100',
    accentDot: 'bg-pink-700',
    swatchHex: '#BE185D',
  },
  unknown: {
    cellBg: 'bg-slate-600 dark:bg-slate-700',
    cellBorder: 'border-slate-700 dark:border-slate-600',
    cellText: 'text-white',
    cellSubText: 'text-slate-200',
    accentDot: 'bg-slate-600',
    swatchHex: '#475569',
  },
};

export interface HeatOverlayStyle {
  style: { backgroundColor?: string; borderColor?: string };
  hasValue: boolean;
}

export function getOverlayHeatStyle(
  el: ChemicalElement,
  mode: ColorOverlayMode,
  isDark: boolean
): HeatOverlayStyle {
  if (mode === 'category' || mode === 'block') {
    return { style: {}, hasValue: true };
  }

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
      style: {
        backgroundColor: isDark ? '#334155' : '#CBD5E1',
        borderColor: isDark ? '#475569' : '#94A3B8',
      },
      hasValue: false,
    };
  }

  // Solid opaque high-contrast scientific scale (Cyan/Cobalt -> Emerald/Amber -> Crimson)
  const hue = mode === 'atomic-radius' ? 210 - t * 185 : 215 - t * 195;
  const lightness = Math.round(44 - t * 7);

  return {
    style: {
      backgroundColor: `hsl(${hue}, 82%, ${lightness}%)`,
      borderColor: `hsl(${hue}, 84%, ${Math.max(24, lightness - 10)}%)`,
    },
    hasValue: true,
  };
}
