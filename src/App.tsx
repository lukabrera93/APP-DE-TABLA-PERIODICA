import { useEffect, useState } from 'react';
import { Bell, X } from 'lucide-react';
import { InteractiveChartsView } from './components/InteractiveChartsView';
import { MoleculeViewer3D } from './components/MoleculeViewer3D';
import { PeriodicTableView } from './components/PeriodicTableView';
import { ProgressHistoryView } from './components/ProgressHistoryView';
import { RemindersModal } from './components/RemindersModal';
import { StudyQuizView } from './components/StudyQuizView';
import { TopBar } from './components/TopBar';
import { WorkspaceToolbar } from './components/WorkspaceToolbar';
import { ELEMENTS } from './data/elements';
import { TRANSLATIONS } from './i18n/translations';
import {
  AppTab,
  ChemicalElement,
  Language,
  ProgressState,
  QuizSessionRecord,
  StudyReminderConfig,
  ThemeMode,
} from './types/chemistry';
import { dispatchLocalNotification, isReminderDue } from './utils/notifications';
import {
  appendQuizSession,
  loadLanguage,
  loadProgress,
  loadReminders,
  loadTheme,
  recordStudyDay,
  saveLanguage,
  saveProgress,
  saveReminders,
  saveTheme,
} from './utils/storage';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(loadTheme);
  const [language, setLanguage] = useState<Language>(loadLanguage);
  const [activeTab, setActiveTab] = useState<AppTab>('table');
  const [selectedElement, setSelectedElement] = useState<ChemicalElement>(ELEMENTS[5]); // Carbon default
  const [bohrSymbol, setBohrSymbol] = useState<string | null>(null);
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [reminderConfig, setReminderConfig] = useState<StudyReminderConfig>(loadReminders);
  const [remindersOpen, setRemindersOpen] = useState(false);
  const [openDetailSignal, setOpenDetailSignal] = useState(0);
  const [toast, setToast] = useState<{ title: string; body: string } | null>(null);

  const t = TRANSLATIONS[language];

  // Sync Tailwind .dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.lang = language;
    saveTheme(theme);
  }, [theme, language]);

  const handleChangeLanguage = (lang: Language) => {
    setLanguage(lang);
    saveLanguage(lang);
  };

  const handleToggleMastered = (atomicNumber: number) => {
    setProgress((prev) => {
      const exists = prev.masteredElements.includes(atomicNumber);
      const nextMastered = exists
        ? prev.masteredElements.filter((n) => n !== atomicNumber)
        : [...prev.masteredElements, atomicNumber];
      const next: ProgressState = {
        ...prev,
        masteredElements: nextMastered,
        studyDates: recordStudyDay(prev.studyDates),
      };
      saveProgress(next);
      return next;
    });
  };

  const handleSelectElement = (el: ChemicalElement) => {
    setSelectedElement(el);
    setProgress((prev) => {
      if (prev.exploredElements.includes(el.number)) return prev;
      const next: ProgressState = {
        ...prev,
        exploredElements: [...prev.exploredElements, el.number],
        studyDates: recordStudyDay(prev.studyDates),
      };
      saveProgress(next);
      return next;
    });
  };

  const handleOpenBohr3D = (symbol: string) => {
    setBohrSymbol(symbol);
    setActiveTab('molecules');
  };

  const handleInspectInTable = (el: ChemicalElement) => {
    handleSelectElement(el);
    setOpenDetailSignal((s) => s + 1);
    setActiveTab('table');
  };

  const handleSessionComplete = (record: QuizSessionRecord) => {
    setProgress((prev) => appendQuizSession(prev, record));
  };

  const handleClearProgress = () => {
    const empty: ProgressState = {
      masteredElements: [],
      exploredElements: [],
      quizHistory: [],
      studyDates: [],
    };
    setProgress(empty);
    saveProgress(empty);
  };

  const handleSaveReminders = (next: StudyReminderConfig) => {
    setReminderConfig(next);
    saveReminders(next);
  };

  const triggerToast = (title: string, body: string) => {
    setToast({ title, body });
    window.setTimeout(() => {
      setToast((cur) => (cur?.body === body ? null : cur));
    }, 6000);
  };

  const handleTestNotification = (message: string) => {
    void dispatchLocalNotification('Atomia', message, triggerToast);
  };

  // Check scheduled local study reminders every 20 seconds
  useEffect(() => {
    if (!reminderConfig.enabled) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      if (isReminderDue(reminderConfig, now)) {
        const msg = reminderConfig.customMessage || t.reminders.defaultMessage;
        void dispatchLocalNotification('Atomia', msg, triggerToast);
        const updated = { ...reminderConfig, lastTriggeredAt: now };
        setReminderConfig(updated);
        saveReminders(updated);
      }
    }, 20000);
    return () => window.clearInterval(id);
  }, [reminderConfig, t.reminders.defaultMessage]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#07090E] dark:text-slate-100 flex flex-col">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenReminders={() => setRemindersOpen(true)}
        reminderEnabled={reminderConfig.enabled}
        t={t}
      />

      <WorkspaceToolbar
        language={language}
        onChangeLanguage={handleChangeLanguage}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        t={t}
      />

      <main className="flex-1">
        {activeTab === 'table' && (
          <PeriodicTableView
            language={language}
            theme={theme}
            selectedElement={selectedElement}
            onSelectElement={handleSelectElement}
            masteredElements={progress.masteredElements}
            onToggleMastered={handleToggleMastered}
            onOpenBohr3D={handleOpenBohr3D}
            openDetailSignal={openDetailSignal}
            t={t}
          />
        )}

        {activeTab === 'molecules' && (
          <MoleculeViewer3D
            language={language}
            theme={theme}
            initialBohrSymbol={bohrSymbol}
            onInspectElementInTable={handleInspectInTable}
            t={t}
          />
        )}

        {activeTab === 'charts' && (
          <InteractiveChartsView
            language={language}
            onSelectElementInTable={handleInspectInTable}
            t={t}
          />
        )}

        {activeTab === 'study' && (
          <StudyQuizView
            language={language}
            onSessionComplete={handleSessionComplete}
            t={t}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressHistoryView
            progress={progress}
            onClearProgress={handleClearProgress}
            t={t}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 pb-20 text-center text-xs text-slate-600 dark:border-slate-800 dark:bg-[#0B0E17] dark:text-slate-400 md:pb-4">
        <span>Atomia · 118 IUPAC</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span className="font-medium text-slate-800 dark:text-slate-200">
          {language === 'es'
            ? 'Desarrollado por Lucio Cabrera'
            : language === 'fr'
            ? 'Développé par Lucio Cabrera'
            : language === 'pt'
            ? 'Desenvolvido por Lucio Cabrera'
            : 'Developed by Lucio Cabrera'}
        </span>
      </footer>

      {remindersOpen && (
        <RemindersModal
          config={reminderConfig}
          onSaveConfig={handleSaveReminders}
          onTestNotification={handleTestNotification}
          onClose={() => setRemindersOpen(false)}
          t={t}
        />
      )}

      {/* In-app Notification Banner Fallback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 right-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-sky-500/40 bg-white p-4 shadow-lg dark:border-sky-400/40 dark:bg-[#111827] md:bottom-4"
        >
          <Bell className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400" />
          <div className="flex-1">
            <div className="text-xs font-bold text-slate-900 dark:text-slate-50">{toast.title}</div>
            <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{toast.body}</div>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
