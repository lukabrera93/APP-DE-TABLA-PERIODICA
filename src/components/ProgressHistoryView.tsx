import React, { useMemo, useState } from 'react';
import { Download, Trash2 } from 'lucide-react';
import { ELEMENTS } from '../data/elements';
import { Translations } from '../i18n/translations';
import { ElementCategory, ProgressState } from '../types/chemistry';
import { CATEGORY_STYLES } from '../utils/themeColors';

interface ProgressHistoryViewProps {
  progress: ProgressState;
  onClearProgress: () => void;
  t: Translations;
}

const MAIN_CATEGORIES: ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition',
  'metalloid',
  'reactive-nonmetal',
  'noble-gas',
  'lanthanide',
  'actinide',
];

export const ProgressHistoryView: React.FC<ProgressHistoryViewProps> = ({
  progress,
  onClearProgress,
  t,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const avgAccuracy = useMemo(() => {
    if (progress.quizHistory.length === 0) return 0;
    const sum = progress.quizHistory.reduce(
      (acc, q) => acc + (q.correctCount / Math.max(1, q.totalQuestions)) * 100,
      0
    );
    return Math.round(sum / progress.quizHistory.length);
  }, [progress.quizHistory]);

  const categoryBreakdown = useMemo(() => {
    return MAIN_CATEGORIES.map((cat) => {
      const total = ELEMENTS.filter((e) => e.category === cat).length;
      const mastered = ELEMENTS.filter(
        (e) => e.category === cat && progress.masteredElements.includes(e.number)
      ).length;
      const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      return { cat, total, mastered, pct };
    });
  }, [progress.masteredElements]);

  const lowestCategory = useMemo(() => {
    const sorted = [...categoryBreakdown].sort((a, b) => a.pct - b.pct);
    return sorted[0];
  }, [categoryBreakdown]);

  const recentSessions = useMemo(
    () => [...progress.quizHistory].slice(0, 12).reverse(),
    [progress.quizHistory]
  );

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `atomia-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="mx-auto max-w-[1440px] space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl text-balance">
            {t.progress.title}
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            {t.progress.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.progress.exportJson}</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:border-rose-900/60 dark:bg-slate-800 dark:text-rose-400 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.progress.clearProgress}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onClearProgress();
                setConfirmReset(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white hover:bg-rose-700 cursor-pointer"
            >
              <span>{t.progress.confirmClear}</span>
            </button>
          )}
        </div>
      </div>

      {/* 4 KPI Summary Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {t.progress.elementsMastered}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
            {progress.masteredElements.length} <span className="text-sm font-normal text-slate-400">/ 118</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {t.progress.quizzesCompleted}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
            {progress.quizHistory.length}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {t.progress.avgAccuracy}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-sky-600 dark:text-sky-400 tabular-nums">
            {avgAccuracy}%
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {t.progress.studyStreak}
          </div>
          <div className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-slate-50 tabular-nums">
            {progress.studyDates.length}{' '}
            <span className="font-sans text-xs font-normal text-slate-400">{t.progress.daysUnit}</span>
          </div>
        </div>
      </div>

      {/* Category Breakdown & Recent Trend */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] lg:col-span-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            {t.progress.categoryMastery}
          </h2>
          <div className="mt-4 space-y-3">
            {categoryBreakdown.map(({ cat, mastered, total, pct }) => (
              <div key={cat}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">
                    {t.categories[cat]}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {mastered}/{total} ({pct}%)
                  </span>
                </div>
                <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: CATEGORY_STYLES[cat].swatchHex,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {lowestCategory && (
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                {t.progress.recommendationTitle}
              </div>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {t.progress.recommendationBody(t.categories[lowestCategory.cat])}
              </p>
            </div>
          )}
        </div>

        {/* SVG Bar/Line Chart of Recent Sessions */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827] lg:col-span-6">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            {t.progress.recentTrends}
          </h2>
          {recentSessions.length === 0 ? (
            <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">{t.progress.noHistory}</p>
          ) : (
            <div className="mt-4">
              <svg viewBox="0 0 480 220" className="w-full" role="img" aria-label={t.progress.recentTrends}>
                {[0, 50, 100].map((v) => {
                  const y = 185 - (v / 100) * 155;
                  return (
                    <g key={v}>
                      <line
                        x1="36"
                        x2="465"
                        y1={y}
                        y2={y}
                        className="stroke-slate-200 dark:stroke-slate-800"
                        strokeDasharray="3 3"
                      />
                      <text
                        x="30"
                        y={y + 3}
                        textAnchor="end"
                        className="fill-slate-400 font-mono text-[10px]"
                      >
                        {v}%
                      </text>
                    </g>
                  );
                })}
                {recentSessions.map((sess, idx) => {
                  const pct = Math.round((sess.correctCount / Math.max(1, sess.totalQuestions)) * 100);
                  const slotW = 420 / Math.max(recentSessions.length, 1);
                  const barW = Math.min(28, slotW * 0.6);
                  const x = 44 + idx * slotW + (slotW - barW) / 2;
                  const h = (pct / 100) * 155;
                  const y = 185 - h;
                  return (
                    <g key={sess.id}>
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={Math.max(2, h)}
                        rx="3"
                        className="fill-sky-600 dark:fill-sky-400"
                      />
                      <text
                        x={x + barW / 2}
                        y={y - 5}
                        textAnchor="middle"
                        className="fill-slate-600 dark:fill-slate-300 font-mono text-[9px]"
                      >
                        {pct}%
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>
      </div>

      {/* History Table */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#111827]">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          {t.progress.historyTableTitle}
        </h2>
        {progress.quizHistory.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{t.progress.noHistory}</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-2.5 pr-4 font-medium">{t.progress.dateCol}</th>
                  <th className="py-2.5 pr-4 font-medium">{t.progress.modeCol}</th>
                  <th className="py-2.5 pr-4 font-medium">{t.progress.topicCol}</th>
                  <th className="py-2.5 pr-4 text-right font-medium">{t.progress.scoreCol}</th>
                  <th className="py-2.5 pr-4 text-right font-medium">{t.progress.streakCol}</th>
                  <th className="py-2.5 text-right font-medium">{t.progress.durationCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                {progress.quizHistory.map((item) => {
                  const pct = Math.round((item.correctCount / Math.max(1, item.totalQuestions)) * 100);
                  return (
                    <tr key={item.id} className="text-slate-700 dark:text-slate-300">
                      <td className="py-2.5 pr-4 font-mono tabular-nums whitespace-nowrap">
                        {new Date(item.timestamp).toLocaleString()}
                      </td>
                      <td className="py-2.5 pr-4 whitespace-nowrap">
                        {item.mode === 'quiz' ? t.study.quizMode : t.study.flashcardMode}
                      </td>
                      <td className="py-2.5 pr-4">{t.study.topics[item.topic]}</td>
                      <td className="py-2.5 pr-4 text-right font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                        {item.correctCount}/{item.totalQuestions} ({pct}%)
                      </td>
                      <td className="py-2.5 pr-4 text-right font-mono tabular-nums">
                        {item.bestStreak}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums">
                        {item.durationSeconds}s
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
