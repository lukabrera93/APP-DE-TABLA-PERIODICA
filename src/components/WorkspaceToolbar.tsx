import React, { useState } from 'react';
import { Download, Globe, Moon, Sun, Wifi, WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { LANGUAGE_LABELS, Translations } from '../i18n/translations';
import { Language, ThemeMode } from '../types/chemistry';

interface WorkspaceToolbarProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  t: Translations;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = ({
  language,
  onChangeLanguage,
  theme,
  onToggleTheme,
  t,
}) => {
  const isOnline = useOnlineStatus();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const languages: Language[] = ['es', 'en', 'fr', 'pt'];

  return (
    <div className="border-b border-slate-200 bg-slate-50/80 dark:border-slate-800/80 dark:bg-[#07090E]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
        {/* Left: Connectivity & offline readiness */}
        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          {isOnline ? (
            <>
              <Wifi className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span className="hidden sm:inline">{t.toolbar.offlineReady}</span>
              <span className="sm:hidden">Offline OK</span>
            </>
          ) : (
            <>
              <WifiOff className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span className="font-medium text-amber-700 dark:text-amber-300">
                {t.toolbar.offlineActive}
              </span>
            </>
          )}
        </div>

        {/* Right: Language switcher, Theme switcher, PWA Install */}
        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-800 dark:bg-slate-900"
          >
            <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-slate-400 sm:block" aria-hidden="true" />
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLanguage(lang)}
                className={`min-h-[34px] min-w-[32px] rounded-md px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  language === lang
                    ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {LANGUAGE_LABELS[lang]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.toolbar.lightMode : t.toolbar.darkMode}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 active:scale-95 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer sm:px-3"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span className="hidden sm:inline">{t.toolbar.lightMode}</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <span className="hidden sm:inline">{t.toolbar.darkMode}</span>
              </>
            )}
          </button>

          {!isInstalled && isInstallable && (
            <button
              type="button"
              onClick={install}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-sky-600 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-100 active:scale-95 dark:border-sky-500 dark:bg-sky-950/50 dark:text-sky-300 dark:hover:bg-sky-900/60 whitespace-nowrap shrink-0 cursor-pointer sm:px-3"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.toolbar.installApp}</span>
            </button>
          )}

          {!isInstalled && !isInstallable && isIOS && (
            <button
              type="button"
              onClick={() => setShowIOSGuide(true)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">{t.toolbar.installIOS}</span>
            </button>
          )}
        </div>
      </div>

      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 sm:items-center sm:p-4">
          <div className="w-full max-w-sm rounded-t-3xl border border-slate-200 bg-white p-6 pb-8 sm:rounded-xl sm:pb-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden" />
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              {t.toolbar.installIOS}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              1. Share → 2. Add to Home Screen
            </p>
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white dark:bg-slate-100 dark:text-slate-900 cursor-pointer"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
