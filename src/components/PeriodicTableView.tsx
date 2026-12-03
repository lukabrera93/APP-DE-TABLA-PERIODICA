import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, Grid3X3, LayoutList, RotateCcw, Search, SlidersHorizontal, Thermometer, X } from 'lucide-react';
import { ELEMENTS, getStateAtTemperature } from '../data/elements';
import { Translations } from '../i18n/translations';
import {
  ChemicalElement,
  ColorOverlayMode,
  ElementBlock,
  ElementCategory,
  Language,
  MatterState,
  ThemeMode,
} from '../types/chemistry';
import { BLOCK_STYLES, CATEGORY_STYLES, getOverlayHeatStyle } from '../utils/themeColors';
import { ElementDetailDrawer } from './ElementDetailDrawer';

interface PeriodicTableViewProps {
  language: Language;
  theme: ThemeMode;
  selectedElement: ChemicalElement;
  onSelectElement: (el: ChemicalElement) => void;
  masteredElements: number[];
  onToggleMastered: (atomicNumber: number) => void;
  onOpenBohr3D: (symbol: string) => void;
  openDetailSignal?: number;
  t: Translations;
}

const CATEGORIES: ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition',
  'metalloid',
  'reactive-nonmetal',
  'noble-gas',
  'lanthanide',
  'actinide',
  'unknown',
];

const BLOCKS: ElementBlock[] = ['s', 'p', 'd', 'f'];

export const PeriodicTableView: React.FC<PeriodicTableViewProps> = ({
  language,
  theme,
  selectedElement,
  onSelectElement,
  masteredElements,
  onToggleMastered,
  onOpenBohr3D,
  openDetailSignal = 0,
  t,
}) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ElementCategory | 'all'>('all');
  const [groupFilter, setGroupFilter] = useState<number | 'all'>('all');
  const [blockFilter, setBlockFilter] = useState<ElementBlock | 'all'>('all');
  const [stateFilter, setStateFilter] = useState<MatterState | 'all'>('all');
  const [temperatureK, setTemperatureK] = useState<number>(298);
  const [enMin, setEnMin] = useState<number>(0);
  const [enMax, setEnMax] = useState<number>(4.0);
  const [includeNoEn, setIncludeNoEn] = useState<boolean>(true);
  const [colorMode, setColorMode] = useState<ColorOverlayMode>('category');

  const [mobileView, setMobileView] = useState<'cards' | 'grid'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'cards' : 'grid'
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    if (openDetailSignal > 0) {
      setDetailOpen(true);
    }
  }, [openDetailSignal]);

  const isDark = theme === 'dark';

  const matchingElements = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ELEMENTS.filter((el) => {
      if (q) {
        const matchesQuery =
          el.symbol.toLowerCase().includes(q) ||
          String(el.number) === q ||
          el.names[language].toLowerCase().includes(q) ||
          el.names.en.toLowerCase().includes(q) ||
          el.names.es.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (categoryFilter !== 'all' && el.category !== categoryFilter) return false;
      if (groupFilter !== 'all' && el.group !== groupFilter) return false;
      if (blockFilter !== 'all' && el.block !== blockFilter) return false;

      const currentState = getStateAtTemperature(el, temperatureK);
      if (stateFilter !== 'all' && currentState !== stateFilter) return false;

      if (el.electronegativity === null) {
        if (!includeNoEn) return false;
      } else {
        if (el.electronegativity < enMin || el.electronegativity > enMax) return false;
      }

      return true;
    });
  }, [search, categoryFilter, groupFilter, blockFilter, stateFilter, temperatureK, enMin, enMax, includeNoEn, language]);

  const matchingNumbers = useMemo(
    () => new Set(matchingElements.map((e) => e.number)),
    [matchingElements]
  );

  const activeFilterCount =
    (categoryFilter !== 'all' ? 1 : 0) +
    (groupFilter !== 'all' ? 1 : 0) +
    (blockFilter !== 'all' ? 1 : 0) +
    (stateFilter !== 'all' ? 1 : 0) +
    (temperatureK !== 298 ? 1 : 0) +
    (enMin > 0 || enMax < 4.0 || !includeNoEn ? 1 : 0);

  const hasActiveFilters = search.trim() !== '' || activeFilterCount > 0;

  const resetFilters = () => {
    setSearch('');
    setCategoryFilter('all');
    setGroupFilter('all');
    setBlockFilter('all');
    setStateFilter('all');
    setTemperatureK(298);
    setEnMin(0);
    setEnMax(4.0);
    setIncludeNoEn(true);
  };

  const renderFilterControls = () => (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Family / Category */}
      <div className="lg:col-span-3">
        <label htmlFor="category-filter" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {t.table.categoryLabel}
        </label>
        <select
          id="category-filter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ElementCategory | 'all')}
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="all">{t.table.allCategories}</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {t.categories[cat]}
            </option>
          ))}
        </select>
      </div>

      {/* IUPAC Group (1-18) */}
      <div className="lg:col-span-2">
        <label htmlFor="group-filter" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {t.table.groupLabel}
        </label>
        <select
          id="group-filter"
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="all">{t.table.allGroups}</option>
          {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
            <option key={g} value={g}>
              {t.table.groupLabel} {g}
            </option>
          ))}
        </select>
      </div>

      {/* Block (s, p, d, f) */}
      <div className="lg:col-span-3">
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {t.table.blockLabel}
        </span>
        <div className="mt-1.5 grid grid-cols-5 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-900">
          {(['all', 's', 'p', 'd', 'f'] as const).map((blk) => (
            <button
              key={blk}
              type="button"
              onClick={() => setBlockFilter(blk)}
              className={`min-h-[36px] rounded-lg px-1.5 py-1.5 font-mono text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                blockFilter === blk
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-50'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {blk === 'all' ? t.table.allBlocks : blk}
            </button>
          ))}
        </div>
      </div>

      {/* State of Matter */}
      <div className="lg:col-span-2">
        <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {t.table.stateLabel}
        </span>
        <div className="mt-1.5 grid grid-cols-4 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-900">
          {(['all', 'solid', 'liquid', 'gas'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStateFilter(st)}
              className={`min-h-[36px] rounded-lg px-1.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap truncate cursor-pointer ${
                stateFilter === st
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-50'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {st === 'all' ? t.table.allStates : t.states[st]}
            </button>
          ))}
        </div>
      </div>

      {/* Color Overlay */}
      <div className="lg:col-span-2">
        <label htmlFor="color-mode" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
          {t.table.colorBy}
        </label>
        <select
          id="color-mode"
          value={colorMode}
          onChange={(e) => setColorMode(e.target.value as ColorOverlayMode)}
          className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="category">{t.table.colorModes.category}</option>
          <option value="block">{t.table.colorModes.block}</option>
          <option value="electronegativity">{t.table.colorModes.electronegativity}</option>
          <option value="atomic-radius">{t.table.colorModes['atomic-radius']}</option>
          <option value="ionization">{t.table.colorModes.ionization}</option>
        </select>
      </div>

      {/* Temperature Scrubber */}
      <div className="border-t border-slate-100 pt-3 dark:border-slate-800 lg:col-span-6">
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="temp-slider" className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
            <Thermometer className="h-4 w-4 text-sky-600 dark:text-sky-400" aria-hidden="true" />
            <span>{t.table.temperatureLabel}:</span>
            <span className="font-mono font-semibold text-slate-900 dark:text-slate-50 tabular-nums">
              {temperatureK} K ({(temperatureK - 273.15).toFixed(0)} °C)
            </span>
          </label>
          {temperatureK !== 298 && (
            <button
              type="button"
              onClick={() => setTemperatureK(298)}
              className="min-h-[32px] font-mono text-xs font-medium text-sky-600 hover:underline dark:text-sky-400 cursor-pointer"
            >
              {t.table.resetTemp}
            </button>
          )}
        </div>
        <input
          id="temp-slider"
          type="range"
          min={0}
          max={6000}
          step={10}
          value={temperatureK}
          onChange={(e) => setTemperatureK(Number(e.target.value))}
          className="mt-2.5 h-6 w-full accent-sky-600 dark:accent-sky-400 cursor-pointer"
        />
      </div>

      {/* Electronegativity Range */}
      <div className="border-t border-slate-100 pt-3 dark:border-slate-800 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {t.table.electronegativityRange}:{' '}
            <strong className="font-mono text-slate-900 dark:text-slate-50 tabular-nums">
              {enMin.toFixed(1)} – {enMax.toFixed(1)} χ
            </strong>
          </span>
          <label className="inline-flex min-h-[32px] items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
            <input
              type="checkbox"
              checked={includeNoEn}
              onChange={(e) => setIncludeNoEn(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-sky-600 dark:border-slate-700"
            />
            <span>{t.table.includeNoEn}</span>
          </label>
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-3">
          <input
            aria-label="Min electronegativity"
            type="range"
            min={0}
            max={3.9}
            step={0.1}
            value={enMin}
            onChange={(e) => {
              const v = Number(e.target.value);
              setEnMin(Math.min(v, enMax));
            }}
            className="h-6 w-full accent-sky-600 dark:accent-sky-400 cursor-pointer"
          />
          <input
            aria-label="Max electronegativity"
            type="range"
            min={0.7}
            max={4.0}
            step={0.1}
            value={enMax}
            onChange={(e) => {
              const v = Number(e.target.value);
              setEnMax(Math.max(v, enMin));
            }}
            className="h-6 w-full accent-sky-600 dark:accent-sky-400 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );

  return (
    <section className="mx-auto max-w-[1440px] space-y-4 px-4 py-4 sm:space-y-6 sm:px-6 sm:py-6">
      {/* Header + Mobile View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl text-balance">
            {t.table.title}
          </h1>
          <p className="mt-1 hidden max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:block">
            {t.table.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
            {t.table.showingCount}: <strong className="text-slate-900 dark:text-slate-100">{matchingNumbers.size}</strong> / 118
          </span>

          {/* Cards vs 18x10 Grid Switcher */}
          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setMobileView('cards')}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                mobileView === 'cards'
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.table.viewCards}</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileView('grid')}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                mobileView === 'grid'
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.table.viewGrid}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Compact Search + Filter Drawer Trigger */}
      <div className="flex items-center gap-2 lg:hidden">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.table.searchPlaceholder}
            aria-label={t.table.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-800 dark:bg-[#111827] dark:text-slate-100"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-400"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors active:scale-95 shrink-0 cursor-pointer ${
            activeFilterCount > 0
              ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
              : 'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-200'
          }`}
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>{t.table.filtersButton}</span>
          {activeFilterCount > 0 && (
            <span className="font-mono text-[11px]">({activeFilterCount})</span>
          )}
        </button>
      </div>

      {/* Desktop Inline Search & Filter Panel */}
      <div className="hidden rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827] lg:block space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="element-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.table.searchPlaceholder}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.table.resetFilters}</span>
            </button>
          )}
        </div>
        {renderFilterControls()}
      </div>

      {/* Block Quick Strip (s, p, d, f) + Category Quick Legend */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-slate-600 dark:text-slate-400 thin-scrollbar">
          <span className="font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            {t.table.blockLabel}:
          </span>
          {BLOCKS.map((blk) => {
            const active = blockFilter === blk;
            return (
              <button
                key={blk}
                type="button"
                onClick={() => setBlockFilter(active ? 'all' : blk)}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-sky-600 bg-sky-50 font-semibold text-sky-700 dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 bg-white hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-xs ${BLOCK_STYLES[blk].accentDot}`}
                  aria-hidden="true"
                />
                <span>{t.table.blocks[blk]}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setColorMode(colorMode === 'block' ? 'category' : 'block')}
            className={`ml-auto inline-flex min-h-[34px] items-center rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              colorMode === 'block'
                ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'text-sky-600 hover:bg-sky-50 dark:text-sky-400 dark:hover:bg-sky-950/40'
            }`}
          >
            {colorMode === 'block' ? t.table.colorModes.category : t.table.colorModes.block}
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-slate-600 dark:text-slate-400 thin-scrollbar">
          {CATEGORIES.filter((c) => c !== 'unknown').map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(active ? 'all' : cat)}
                className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-slate-200 font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-50'
                    : 'hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800/60 dark:hover:text-slate-200'
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-xs ${CATEGORY_STYLES[cat].accentDot}`}
                  aria-hidden="true"
                />
                <span>{t.categories[cat]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* View Mode 1: Thumb-Friendly Cards / Tap List */}
      {mobileView === 'cards' ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {matchingElements.map((el) => {
            const cellStyle = colorMode === 'block' ? BLOCK_STYLES[el.block] : CATEGORY_STYLES[el.category];
            const dynState = getStateAtTemperature(el, temperatureK);
            const isMastered = masteredElements.includes(el.number);
            const isSelected = selectedElement.number === el.number && detailOpen;

            return (
              <button
                key={el.number}
                type="button"
                onClick={() => {
                  onSelectElement(el);
                  setDetailOpen(true);
                }}
                className={`flex min-h-[68px] items-center gap-3.5 rounded-2xl border bg-white p-3 text-left transition-transform active:scale-[0.99] dark:bg-[#111827] cursor-pointer ${
                  isSelected
                    ? 'border-sky-600 ring-1 ring-sky-600 dark:border-sky-400 dark:ring-sky-400'
                    : 'border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700'
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border ${cellStyle.cellBg} ${cellStyle.cellBorder}`}
                >
                  <span className={`font-mono text-[10px] leading-none tabular-nums ${cellStyle.cellSubText}`}>
                    {el.number}
                  </span>
                  <span className={`mt-0.5 text-lg font-bold leading-none ${cellStyle.cellText}`}>
                    {el.symbol}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-50">
                      {el.names[language]}
                    </span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300 shrink-0">
                      {el.block}
                    </span>
                    {isMastered && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                    {t.states[dynState]} · {el.atomicMass.toFixed(2)} u
                    {el.electronegativity !== null ? ` · χ ${el.electronegativity.toFixed(2)}` : ''}
                  </div>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      ) : (
        /* View Mode 2: Full 18-Column Periodic Table Grid */
        <div className="overflow-x-auto pb-2 thin-scrollbar">
          <div className="min-w-[980px] rounded-xl border border-slate-200 bg-white p-3 sm:p-4 dark:border-slate-800 dark:bg-[#0B0E17]">
            <div
              className="grid gap-1"
              style={{
                gridTemplateColumns: 'repeat(18, minmax(0, 1fr))',
                gridTemplateRows: 'repeat(10, auto)',
              }}
            >
              <div
                style={{ gridRow: 6, gridColumn: 3 }}
                className="flex items-center justify-center rounded-md border border-violet-700 bg-violet-600 p-1 text-center font-mono text-[10px] font-semibold text-white"
              >
                57–71
              </div>
              <div
                style={{ gridRow: 7, gridColumn: 3 }}
                className="flex items-center justify-center rounded-md border border-pink-800 bg-pink-700 p-1 text-center font-mono text-[10px] font-semibold text-white"
              >
                89–103
              </div>

              <div style={{ gridRow: 8, gridColumn: '1 / span 18' }} className="h-3" />

              <div
                style={{ gridRow: 9, gridColumn: '1 / span 3' }}
                className="flex items-center justify-end pr-2 text-[11px] font-medium text-slate-500 dark:text-slate-400"
              >
                {t.table.lanthanides}
              </div>
              <div
                style={{ gridRow: 10, gridColumn: '1 / span 3' }}
                className="flex items-center justify-end pr-2 text-[11px] font-medium text-slate-500 dark:text-slate-400"
              >
                {t.table.actinides}
              </div>

              {ELEMENTS.map((el) => {
                const isMatch = matchingNumbers.has(el.number);
                const isSelected = selectedElement.number === el.number && detailOpen;
                const isMastered = masteredElements.includes(el.number);
                const cellStyle =
                  colorMode === 'block' ? BLOCK_STYLES[el.block] : CATEGORY_STYLES[el.category];
                const heat = getOverlayHeatStyle(el, colorMode, isDark);
                const dynState = getStateAtTemperature(el, temperatureK);
                const stateMarker = dynState === 'gas' ? 'G' : dynState === 'liquid' ? 'L' : 'S';

                const isSolidColored = colorMode === 'category' || colorMode === 'block' || heat.hasValue;
                const primaryTextClass = isSolidColored
                  ? 'text-white'
                  : 'text-slate-800 dark:text-slate-100';
                const secondaryTextClass = isSolidColored
                  ? 'text-white/85'
                  : 'text-slate-600 dark:text-slate-300';

                return (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => {
                      onSelectElement(el);
                      setDetailOpen(true);
                    }}
                    style={{
                      gridRow: el.gridRow,
                      gridColumn: el.gridCol,
                      ...heat.style,
                    }}
                    title={`${el.number} ${el.names[language]} (${el.symbol}) · ${t.table.blocks[el.block]}`}
                    className={`group relative flex min-h-[54px] flex-col justify-between rounded-md border p-1 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      colorMode === 'category' || colorMode === 'block'
                        ? `${cellStyle.cellBg} ${cellStyle.cellBorder}`
                        : ''
                    } ${
                      isMatch
                        ? 'opacity-100 hover:-translate-y-0.5 hover:shadow-md'
                        : 'opacity-20 saturate-0'
                    } ${
                      isSelected
                        ? 'ring-2 ring-slate-900 ring-offset-1 dark:ring-white dark:ring-offset-[#0B0E17] z-10'
                        : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-0.5 leading-none">
                      <span className={`font-mono text-[9px] font-medium tabular-nums ${secondaryTextClass}`}>
                        {el.number}
                      </span>
                      <span className={`font-mono text-[8px] font-medium ${secondaryTextClass}`}>
                        {isMastered ? (
                          <Check className={`h-2.5 w-2.5 ${primaryTextClass}`} />
                        ) : (
                          `${el.block}·${stateMarker}`
                        )}
                      </span>
                    </div>

                    <div className={`text-center text-sm font-bold leading-tight ${primaryTextClass}`}>
                      {el.symbol}
                    </div>

                    <div className={`truncate text-center text-[9px] leading-tight ${secondaryTextClass}`}>
                      {colorMode === 'block'
                        ? t.table.blocks[el.block]
                        : colorMode === 'electronegativity'
                        ? el.electronegativity !== null
                          ? el.electronegativity.toFixed(2)
                          : '—'
                        : colorMode === 'atomic-radius'
                        ? el.atomicRadiusPm !== null
                          ? `${el.atomicRadiusPm}`
                          : '—'
                        : colorMode === 'ionization'
                        ? el.ionizationEnergyEV !== null
                          ? `${el.ionizationEnergyEV.toFixed(1)}`
                          : '—'
                        : el.names[language]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {matchingNumbers.size === 0 && (
        <p className="rounded-xl border border-slate-200 bg-white px-4 py-4 text-center text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          {t.table.noResults}
        </p>
      )}

      {/* Mobile Filter Bottom Sheet */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-slate-950/55 lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl border-t border-slate-200 bg-white px-5 pb-6 pt-3 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-50">
                {t.table.filtersButton}
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs font-medium text-sky-600 dark:text-sky-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{t.table.resetFilters}</span>
                </button>
              )}
            </div>

            {renderFilterControls()}

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-5 min-h-[48px] w-full rounded-xl bg-sky-600 px-4 py-3 text-sm font-semibold text-white active:scale-[0.98] dark:bg-sky-500 dark:text-slate-950"
            >
              {t.table.applyFilters} ({matchingNumbers.size})
            </button>
          </div>
        </div>
      )}

      {/* Element Detail Sheet / Panel */}
      {detailOpen && (
        <ElementDetailDrawer
          element={selectedElement}
          language={language}
          temperatureK={temperatureK}
          isMastered={masteredElements.includes(selectedElement.number)}
          onToggleMastered={onToggleMastered}
          onOpenBohr3D={onOpenBohr3D}
          onClose={() => setDetailOpen(false)}
          t={t}
        />
      )}
    </section>
  );
};
