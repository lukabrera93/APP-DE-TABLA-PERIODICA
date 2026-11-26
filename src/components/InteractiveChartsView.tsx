import React, { useMemo, useState } from 'react';
import { ELEMENT_BY_NUMBER, ELEMENTS } from '../data/elements';
import { Translations } from '../i18n/translations';
import { ChemicalElement, Language } from '../types/chemistry';
import { CATEGORY_STYLES } from '../utils/themeColors';

type TrendMetric =
  | 'electronegativity'
  | 'ionizationEnergyEV'
  | 'atomicRadiusPm'
  | 'meltingPointK'
  | 'boilingPointK'
  | 'density';

interface InteractiveChartsViewProps {
  language: Language;
  onSelectElementInTable: (el: ChemicalElement) => void;
  t: Translations;
}

const METRICS: TrendMetric[] = [
  'electronegativity',
  'ionizationEnergyEV',
  'atomicRadiusPm',
  'meltingPointK',
  'boilingPointK',
  'density',
];

export const InteractiveChartsView: React.FC<InteractiveChartsViewProps> = ({
  language,
  onSelectElementInTable,
  t,
}) => {
  const [metric, setMetric] = useState<TrendMetric>('electronegativity');
  const [periodFilter, setPeriodFilter] = useState<number | 'all'>('all');
  const [hoveredEl, setHoveredEl] = useState<ChemicalElement | null>(null);

  const [compareA, setCompareA] = useState<number>(6);  // Carbon
  const [compareB, setCompareB] = useState<number>(8);  // Oxygen
  const [compareC, setCompareC] = useState<number>(14); // Silicon

  // Trend chart data
  const chartPoints = useMemo(() => {
    const filtered = ELEMENTS.filter((el) => {
      if (periodFilter !== 'all' && el.period !== periodFilter) return false;
      const val = el[metric];
      return val !== null && Number.isFinite(val);
    });
    return filtered;
  }, [metric, periodFilter]);

  const { minZ, maxZ, minVal, maxVal } = useMemo(() => {
    if (chartPoints.length === 0) {
      return { minZ: 1, maxZ: 118, minVal: 0, maxVal: 1 };
    }
    let loZ = 118;
    let hiZ = 1;
    let loV = Infinity;
    let hiV = -Infinity;
    for (const el of chartPoints) {
      const v = el[metric] as number;
      if (el.number < loZ) loZ = el.number;
      if (el.number > hiZ) hiZ = el.number;
      if (v < loV) loV = v;
      if (v > hiV) hiV = v;
    }
    return {
      minZ: periodFilter === 'all' ? 1 : loZ,
      maxZ: periodFilter === 'all' ? 118 : Math.max(loZ + 1, hiZ),
      minVal: 0,
      maxVal: hiV <= 0 ? 1 : hiV * 1.08,
    };
  }, [chartPoints, metric, periodFilter]);

  // SVG dimensions
  const W = 820;
  const H = 340;
  const PAD_L = 56;
  const PAD_R = 24;
  const PAD_T = 24;
  const PAD_B = 42;
  const plotW = W - PAD_L - PAD_R;
  const plotH = H - PAD_T - PAD_B;

  const toX = (z: number) => PAD_L + ((z - minZ) / Math.max(1, maxZ - minZ)) * plotW;
  const toY = (v: number) => PAD_T + plotH - ((v - minVal) / Math.max(0.0001, maxVal - minVal)) * plotH;

  const polylinePath = useMemo(() => {
    if (chartPoints.length === 0) return '';
    return chartPoints
      .map((el, i) => `${i === 0 ? 'M' : 'L'} ${toX(el.number).toFixed(1)} ${toY(el[metric] as number).toFixed(1)}`)
      .join(' ');
  }, [chartPoints, metric, minZ, maxZ, maxVal]);

  // Radar comparison axes
  const radarAxes: { key: TrendMetric; label: string; max: number }[] = [
    { key: 'electronegativity', label: 'EN (χ)', max: 4.0 },
    { key: 'ionizationEnergyEV', label: 'IE (eV)', max: 25 },
    { key: 'atomicRadiusPm', label: 'Radius (pm)', max: 310 },
    { key: 'meltingPointK', label: 'Melt (K)', max: 3800 },
    { key: 'density', label: 'Density', max: 23 },
  ];

  const comparedElements = useMemo(() => {
    const list: { el: ChemicalElement; stroke: string; fill: string }[] = [];
    const elA = ELEMENT_BY_NUMBER[compareA];
    const elB = ELEMENT_BY_NUMBER[compareB];
    const elC = compareC > 0 ? ELEMENT_BY_NUMBER[compareC] : undefined;
    if (elA) list.push({ el: elA, stroke: '#0284C7', fill: 'rgba(2, 132, 199, 0.18)' });
    if (elB) list.push({ el: elB, stroke: '#D97706', fill: 'rgba(217, 119, 6, 0.16)' });
    if (elC) list.push({ el: elC, stroke: '#059669', fill: 'rgba(5, 150, 105, 0.16)' });
    return list;
  }, [compareA, compareB, compareC]);

  const radarPolygon = (el: ChemicalElement) => {
    const cx = 160;
    const cy = 150;
    const maxR = 104;
    return radarAxes
      .map((axis, idx) => {
        const angle = (2 * Math.PI * idx) / radarAxes.length - Math.PI / 2;
        const raw = el[axis.key];
        const norm = raw !== null ? Math.min(1, Math.max(0.05, raw / axis.max)) : 0.05;
        const r = norm * maxR;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <section className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl text-balance">
          {t.charts.title}
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          {t.charts.subtitle}
        </p>
      </div>

      {/* Chart 1: Interactive Periodic Trends Line/Scatter */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              {t.charts.trendChartTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {hoveredEl
                ? `${hoveredEl.names[language]} (${hoveredEl.symbol}, Z=${hoveredEl.number}) — ${
                    hoveredEl[metric]
                  } ${t.charts.units[metric]}`
                : t.charts.hoverPrompt}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label htmlFor="chart-metric" className="sr-only">
                {t.charts.metricLabel}
              </label>
              <select
                id="chart-metric"
                value={metric}
                onChange={(e) => setMetric(e.target.value as TrendMetric)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {METRICS.map((m) => (
                  <option key={m} value={m}>
                    {t.charts.metrics[m]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="chart-period" className="sr-only">
                {t.charts.periodFilter}
              </label>
              <select
                id="chart-period"
                value={periodFilter}
                onChange={(e) =>
                  setPeriodFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))
                }
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="all">{t.charts.allPeriods}</option>
                {[1, 2, 3, 4, 5, 6, 7].map((p) => (
                  <option key={p} value={p}>
                    {t.charts.periodFilter} {p}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto thin-scrollbar">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="min-w-[680px] w-full select-none"
            role="img"
            aria-label={t.charts.trendChartTitle}
          >
            {/* Horizontal grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const val = minVal + (maxVal - minVal) * frac;
              const y = toY(val);
              return (
                <g key={frac}>
                  <line
                    x1={PAD_L}
                    x2={W - PAD_R}
                    y1={y}
                    y2={y}
                    className="stroke-slate-200 dark:stroke-slate-800"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + 3}
                    textAnchor="end"
                    className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
                  >
                    {val >= 100 ? val.toFixed(0) : val.toFixed(1)}
                  </text>
                </g>
              );
            })}

            {/* Period boundary vertical lines when showing all periods */}
            {periodFilter === 'all' &&
              [2, 10, 18, 36, 54, 86].map((nobleZ) => {
                const x = toX(nobleZ);
                return (
                  <line
                    key={nobleZ}
                    x1={x}
                    x2={x}
                    y1={PAD_T}
                    y2={H - PAD_B}
                    className="stroke-slate-200/80 dark:stroke-slate-800"
                    strokeWidth="1"
                  />
                );
              })}

            {/* Axis baseline */}
            <line
              x1={PAD_L}
              x2={W - PAD_R}
              y1={H - PAD_B}
              y2={H - PAD_B}
              className="stroke-slate-300 dark:stroke-slate-700"
            />
            <line
              x1={PAD_L}
              x2={PAD_L}
              y1={PAD_T}
              y2={H - PAD_B}
              className="stroke-slate-300 dark:stroke-slate-700"
            />

            {/* Connecting curve */}
            {polylinePath && (
              <path
                d={polylinePath}
                fill="none"
                className="stroke-sky-600/55 dark:stroke-sky-400/55"
                strokeWidth="1.75"
              />
            )}

            {/* Hover crosshair */}
            {hoveredEl && hoveredEl[metric] !== null && (
              <>
                <line
                  x1={toX(hoveredEl.number)}
                  x2={toX(hoveredEl.number)}
                  y1={PAD_T}
                  y2={H - PAD_B}
                  className="stroke-sky-500/60"
                  strokeDasharray="2 2"
                />
                <line
                  x1={PAD_L}
                  x2={W - PAD_R}
                  y1={toY(hoveredEl[metric] as number)}
                  y2={toY(hoveredEl[metric] as number)}
                  className="stroke-sky-500/60"
                  strokeDasharray="2 2"
                />
              </>
            )}

            {/* Data Points */}
            {chartPoints.map((el) => {
              const cx = toX(el.number);
              const cy = toY(el[metric] as number);
              const isHover = hoveredEl?.number === el.number;
              return (
                <circle
                  key={el.number}
                  cx={cx}
                  cy={cy}
                  r={isHover ? 6 : 3.6}
                  fill={CATEGORY_STYLES[el.category].swatchHex}
                  stroke="#ffffff"
                  strokeWidth={isHover ? 2 : 0.8}
                  className="cursor-pointer transition-transform"
                  onMouseEnter={() => setHoveredEl(el)}
                  onClick={() => onSelectElementInTable(el)}
                />
              );
            })}

            {/* X-axis ticks */}
            {[1, 20, 40, 60, 80, 100, 118]
              .filter((z) => z >= minZ && z <= maxZ)
              .map((z) => (
                <text
                  key={z}
                  x={toX(z)}
                  y={H - PAD_B + 18}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 font-mono text-[10px]"
                >
                  Z={z}
                </text>
              ))}
          </svg>
        </div>
      </div>

      {/* Chart 2: Element Radar Comparison */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div>
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              {t.charts.radarChartTitle}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.charts.compareElements}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
            <div>
              <label htmlFor="comp-a" className="block text-xs font-medium text-sky-600 dark:text-sky-400">
                {t.charts.elementA}
              </label>
              <select
                id="comp-a"
                value={compareA}
                onChange={(e) => setCompareA(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {ELEMENTS.map((el) => (
                  <option key={el.number} value={el.number}>
                    {el.number}. {el.names[language]} ({el.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="comp-b" className="block text-xs font-medium text-amber-600 dark:text-amber-400">
                {t.charts.elementB}
              </label>
              <select
                id="comp-b"
                value={compareB}
                onChange={(e) => setCompareB(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {ELEMENTS.map((el) => (
                  <option key={el.number} value={el.number}>
                    {el.number}. {el.names[language]} ({el.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="comp-c" className="block text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {t.charts.elementC}
              </label>
              <select
                id="comp-c"
                value={compareC}
                onChange={(e) => setCompareC(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value={0}>{t.charts.noneOption}</option>
                {ELEMENTS.map((el) => (
                  <option key={el.number} value={el.number}>
                    {el.number}. {el.names[language]} ({el.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Numeric Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2 font-medium">{t.charts.metricLabel}</th>
                  {comparedElements.map(({ el, stroke }) => (
                    <th key={el.number} className="py-2 text-right font-mono font-semibold" style={{ color: stroke }}>
                      {el.symbol}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {radarAxes.map((ax) => (
                  <tr key={ax.key}>
                    <td className="py-2 text-slate-600 dark:text-slate-300">{ax.label}</td>
                    {comparedElements.map(({ el }) => (
                      <td
                        key={el.number}
                        className="py-2 text-right font-mono font-medium text-slate-900 dark:text-slate-100 tabular-nums"
                      >
                        {el[ax.key] !== null ? el[ax.key] : '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SVG Radar */}
        <div className="flex items-center justify-center lg:col-span-7">
          <svg viewBox="0 0 320 300" className="h-72 w-72 sm:h-80 sm:w-80" role="img" aria-label={t.charts.radarChartTitle}>
            {/* Grid pentagons */}
            {[0.25, 0.5, 0.75, 1].map((scale) => {
              const pts = radarAxes
                .map((_, idx) => {
                  const angle = (2 * Math.PI * idx) / radarAxes.length - Math.PI / 2;
                  const r = scale * 104;
                  return `${(160 + r * Math.cos(angle)).toFixed(1)},${(150 + r * Math.sin(angle)).toFixed(1)}`;
                })
                .join(' ');
              return (
                <polygon
                  key={scale}
                  points={pts}
                  fill="none"
                  className="stroke-slate-200 dark:stroke-slate-700"
                  strokeWidth="1"
                />
              );
            })}

            {/* Radial axis lines & labels */}
            {radarAxes.map((ax, idx) => {
              const angle = (2 * Math.PI * idx) / radarAxes.length - Math.PI / 2;
              const x2 = 160 + 104 * Math.cos(angle);
              const y2 = 150 + 104 * Math.sin(angle);
              const lx = 160 + 124 * Math.cos(angle);
              const ly = 150 + 124 * Math.sin(angle);
              return (
                <g key={ax.key}>
                  <line
                    x1="160"
                    y1="150"
                    x2={x2}
                    y2={y2}
                    className="stroke-slate-200 dark:stroke-slate-700"
                  />
                  <text
                    x={lx}
                    y={ly + 3}
                    textAnchor="middle"
                    className="fill-slate-600 dark:fill-slate-300 font-mono text-[9px] font-medium"
                  >
                    {ax.label}
                  </text>
                </g>
              );
            })}

            {/* Element polygons */}
            {comparedElements.map(({ el, stroke, fill }) => (
              <polygon
                key={el.number}
                points={radarPolygon(el)}
                fill={fill}
                stroke={stroke}
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
};
