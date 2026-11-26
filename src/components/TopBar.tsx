import React from 'react';
import { Bell, Box, GraduationCap, Grid3X3, History, LineChart } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { AppTab } from '../types/chemistry';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onOpenReminders: () => void;
  reminderEnabled: boolean;
  t: Translations;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  onOpenReminders,
  reminderEnabled,
  t,
}) => {
  const navItems: {
    id: AppTab;
    label: string;
    mobileLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'table', label: t.nav.table, mobileLabel: t.nav.mobileTable, icon: Grid3X3 },
    { id: 'molecules', label: t.nav.molecules, mobileLabel: t.nav.mobileMolecules, icon: Box },
    { id: 'charts', label: t.nav.charts, mobileLabel: t.nav.mobileCharts, icon: LineChart },
    { id: 'study', label: t.nav.study, mobileLabel: t.nav.mobileStudy, icon: GraduationCap },
    { id: 'progress', label: t.nav.progress, mobileLabel: t.nav.mobileProgress, icon: History },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 dark:border-slate-800 dark:bg-[#0B0E17]/95">
        <div className="mx-auto flex h-13 max-w-[1440px] items-center justify-between gap-8 px-4 sm:h-14 sm:px-6">
          {/* Zone 1: Single text element Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('table');
            }}
            className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded"
          >
            Atomia
          </a>

          {/* Zone 2: Desktop single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded ${
                    isActive
                      ? 'text-sky-600 dark:text-sky-400 font-semibold'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-sky-600 dark:bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenReminders}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-700 active:scale-[0.98] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B0E17]"
            >
              <Bell className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.reminders}</span>
              {reminderEnabled && (
                <span className="font-mono text-[10px] opacity-90">ON</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Thumb-Zone Bottom Tab Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] dark:border-slate-800 dark:bg-[#0B0E17]/95 md:hidden"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 transition-colors active:scale-95 cursor-pointer ${
                isActive
                  ? 'text-sky-600 dark:text-sky-400'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span
                className={`text-[10px] leading-tight tracking-tight truncate max-w-full ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
