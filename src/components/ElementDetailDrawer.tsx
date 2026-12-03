import React from 'react';
import { Atom, CheckCircle2, Circle, X } from 'lucide-react';
import { getStateAtTemperature } from '../data/elements';
import { Translations } from '../i18n/translations';
import { ChemicalElement, Language } from '../types/chemistry';
import { CATEGORY_STYLES } from '../utils/themeColors';

interface ElementDetailDrawerProps {
  element: ChemicalElement;
  language: Language;
  temperatureK: number;
  isMastered: boolean;
  onToggleMastered: (atomicNumber: number) => void;
  onOpenBohr3D: (symbol: string) => void;
  onClose: () => void;
  t: Translations;
}

export const ElementDetailDrawer: React.FC<ElementDetailDrawerProps> = ({
  element,
  language,
  temperatureK,
  isMastered,
  onToggleMastered,
  onOpenBohr3D,
  onClose,
  t,
}) => {
  const catStyle = CATEGORY_STYLES[element.category];
  const dynamicState = getStateAtTemperature(element, temperatureK);
  const name = element.names[language];
  const categoryLabel = t.categories[element.category];
  const stateLabel = t.states[dynamicState];

  const toCelsius = (k: number | null) =>
    k === null ? t.detail.notAvailable : `${(k - 273.15).toFixed(1)} °C`;

  const rows: { label: string; value: string }[] = [
    { label: t.detail.atomicMass, value: `${element.atomicMass.toFixed(3)} u` },
    { label: t.detail.block, value: t.table.blocks[element.block] },
    {
      label: t.detail.electronegativity,
      value:
        element.electronegativity !== null
          ? `${element.electronegativity.toFixed(2)} χ`
          : t.detail.notAvailable,
    },
    { label: t.detail.stateAtTemp, value: `${stateLabel} (${temperatureK} K)` },
    { label: t.detail.electronConfig, value: element.electronConfiguration },
    { label: t.detail.shells, value: element.shells.join(' · ') },
    {
      label: t.detail.meltingPoint,
      value:
        element.meltingPointK !== null
          ? `${element.meltingPointK} K (${toCelsius(element.meltingPointK)})`
          : t.detail.notAvailable,
    },
    {
      label: t.detail.boilingPoint,
      value:
        element.boilingPointK !== null
          ? `${element.boilingPointK} K (${toCelsius(element.boilingPointK)})`
          : t.detail.notAvailable,
    },
    {
      label: t.detail.density,
      value: element.density !== null ? `${element.density} g/cm³` : t.detail.notAvailable,
    },
    {
      label: t.detail.ionizationEnergy,
      value:
        element.ionizationEnergyEV !== null
          ? `${element.ionizationEnergyEV} eV`
          : t.detail.notAvailable,
    },
    {
      label: t.detail.atomicRadius,
      value:
        element.atomicRadiusPm !== null
          ? `${element.atomicRadiusPm} pm`
          : t.detail.notAvailable,
    },
    { label: t.detail.oxidationStates, value: element.oxidationStates },
    { label: t.detail.discoveredBy, value: `${element.discoveredBy} (${element.yearDiscovered})` },
  ];

  const shellCount = element.shells.length;
  const maxRadius = 68;
  const minRadius = 18;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-slate-950/55 lg:static lg:inset-auto lg:z-auto lg:block lg:bg-transparent"
      onClick={onClose}
    >
      <aside
        aria-label={name}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85dvh] w-full overflow-y-auto rounded-t-3xl border-t border-slate-200 bg-white px-5 pb-8 pt-3 dark:border-slate-800 dark:bg-[#111827] lg:max-h-none lg:rounded-xl lg:border lg:p-5"
      >
        {/* Mobile Drag Handle */}
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 lg:hidden"
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <div
              className={`flex h-15 w-15 shrink-0 flex-col items-center justify-center rounded-2xl border ${catStyle.cellBg} ${catStyle.cellBorder}`}
            >
              <span className="font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                {element.number}
              </span>
              <span className="text-2xl font-bold leading-none text-slate-900 dark:text-slate-50">
                {element.symbol}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50">{name}</h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {categoryLabel} · {t.table.groupLabel} {element.group} · {t.charts.periodFilter} {element.period} · {t.table.blocks[element.block]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detail.close}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Bohr Shell SVG + Thumb Actions */}
        <div className="mt-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-[156px_1fr]">
          <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-[#0B0E17]">
            <svg viewBox="0 0 160 160" className="h-32 w-32 sm:h-36 sm:w-36" role="img" aria-label={`Bohr model ${name}`}>
              <circle cx="80" cy="80" r="10" fill={catStyle.swatchHex} />
              <text
                x="80"
                y="83"
                textAnchor="middle"
                className="fill-white font-mono text-[9px] font-semibold"
              >
                {element.symbol}
              </text>
              {element.shells.map((electronCount, idx) => {
                const r =
                  shellCount === 1
                    ? 42
                    : minRadius + ((maxRadius - minRadius) * (idx + 1)) / shellCount;
                return (
                  <g key={idx}>
                    <circle
                      cx="80"
                      cy="80"
                      r={r}
                      fill="none"
                      className="stroke-slate-300 dark:stroke-slate-700"
                      strokeWidth="1"
                    />
                    {Array.from({ length: electronCount }).map((_, eIdx) => {
                      const angle = (2 * Math.PI * eIdx) / electronCount - Math.PI / 2;
                      const cx = 80 + r * Math.cos(angle);
                      const cy = 80 + r * Math.sin(angle);
                      return (
                        <circle
                          key={eIdx}
                          cx={cx}
                          cy={cy}
                          r={shellCount > 5 ? 2.1 : 2.6}
                          className="fill-sky-600 dark:fill-sky-400"
                        />
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {t.detail.summaryTemplate(
                name,
                element.number,
                categoryLabel,
                stateLabel,
                element.group,
                element.period
              )}
            </p>
            <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap">
              <button
                type="button"
                onClick={() => onToggleMastered(element.number)}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer ${
                  isMastered
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {isMastered ? (
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{isMastered ? t.detail.mastered : t.detail.markMastered}</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenBohr3D(element.symbol)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 active:scale-[0.98] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Atom className="h-4 w-4" aria-hidden="true" />
                <span>{t.detail.viewBohr3D}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabular Properties Grid */}
        <dl className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 border-t border-slate-200 pt-4 sm:grid-cols-2 dark:border-slate-800">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-3 border-b border-slate-100 pb-2 dark:border-slate-800/70"
            >
              <dt className="text-xs text-slate-500 dark:text-slate-400">{row.label}</dt>
              <dd className="text-right font-mono text-xs font-medium text-slate-900 dark:text-slate-100 tabular-nums">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
};
