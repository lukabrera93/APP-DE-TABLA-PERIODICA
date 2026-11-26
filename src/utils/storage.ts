import { Language, ProgressState, QuizSessionRecord, StudyReminderConfig, ThemeMode } from '../types/chemistry';

const KEYS = {
  THEME: 'atomia_theme_v1',
  LANGUAGE: 'atomia_lang_v1',
  PROGRESS: 'atomia_progress_v1',
  REMINDERS: 'atomia_reminders_v1',
};

const DEFAULT_PROGRESS: ProgressState = {
  masteredElements: [],
  exploredElements: [],
  quizHistory: [],
  studyDates: [],
};

const DEFAULT_REMINDERS: StudyReminderConfig = {
  enabled: false,
  timeHHMM: '18:00',
  intervalMinutes: 0,
  customMessage: '',
  lastTriggeredAt: null,
};

export function getTodayDateStr(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(KEYS.THEME);
    if (raw === 'dark' || raw === 'light') return raw;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(KEYS.THEME, theme);
  } catch {
    // ignore storage errors
  }
}

export function loadLanguage(): Language {
  try {
    const raw = localStorage.getItem(KEYS.LANGUAGE);
    if (raw === 'es' || raw === 'en' || raw === 'fr' || raw === 'pt') return raw;
    return 'es';
  } catch {
    return 'es';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(KEYS.LANGUAGE, lang);
  } catch {
    // ignore
  }
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEYS.PROGRESS);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      masteredElements: Array.isArray(parsed.masteredElements) ? parsed.masteredElements : [],
      exploredElements: Array.isArray(parsed.exploredElements) ? parsed.exploredElements : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      studyDates: Array.isArray(parsed.studyDates) ? parsed.studyDates : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    localStorage.setItem(KEYS.PROGRESS, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function recordStudyDay(dates: string[]): string[] {
  const today = getTodayDateStr();
  if (dates.includes(today)) return dates;
  return [...dates, today].slice(-365);
}

export function appendQuizSession(prev: ProgressState, record: QuizSessionRecord): ProgressState {
  const next: ProgressState = {
    ...prev,
    quizHistory: [record, ...prev.quizHistory].slice(0, 100),
    studyDates: recordStudyDay(prev.studyDates),
  };
  saveProgress(next);
  return next;
}

export function loadReminders(): StudyReminderConfig {
  try {
    const raw = localStorage.getItem(KEYS.REMINDERS);
    if (!raw) return DEFAULT_REMINDERS;
    const parsed = JSON.parse(raw) as Partial<StudyReminderConfig>;
    return {
      enabled: Boolean(parsed.enabled),
      timeHHMM: typeof parsed.timeHHMM === 'string' ? parsed.timeHHMM : '18:00',
      intervalMinutes: typeof parsed.intervalMinutes === 'number' ? parsed.intervalMinutes : 0,
      customMessage: typeof parsed.customMessage === 'string' ? parsed.customMessage : '',
      lastTriggeredAt: typeof parsed.lastTriggeredAt === 'number' ? parsed.lastTriggeredAt : null,
    };
  } catch {
    return DEFAULT_REMINDERS;
  }
}

export function saveReminders(config: StudyReminderConfig): void {
  try {
    localStorage.setItem(KEYS.REMINDERS, JSON.stringify(config));
  } catch {
    // ignore
  }
}
