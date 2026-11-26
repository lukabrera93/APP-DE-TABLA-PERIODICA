import React, { useState } from 'react';
import { Bell, Check, Send, X } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { StudyReminderConfig } from '../types/chemistry';
import {
  getNotificationPermissionState,
  NotificationPermissionState,
  requestNotificationPermission,
} from '../utils/notifications';

interface RemindersModalProps {
  config: StudyReminderConfig;
  onSaveConfig: (next: StudyReminderConfig) => void;
  onTestNotification: (message: string) => void;
  onClose: () => void;
  t: Translations;
}

export const RemindersModal: React.FC<RemindersModalProps> = ({
  config,
  onSaveConfig,
  onTestNotification,
  onClose,
  t,
}) => {
  const [enabled, setEnabled] = useState(config.enabled);
  const [scheduleType, setScheduleType] = useState<'daily' | 'interval'>(
    config.intervalMinutes > 0 ? 'interval' : 'daily'
  );
  const [timeHHMM, setTimeHHMM] = useState(config.timeHHMM || '18:00');
  const [intervalMinutes, setIntervalMinutes] = useState(
    config.intervalMinutes > 0 ? config.intervalMinutes : 30
  );
  const [customMessage, setCustomMessage] = useState(
    config.customMessage || t.reminders.defaultMessage
  );
  const [perm, setPerm] = useState<NotificationPermissionState>(getNotificationPermissionState);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleRequestPerm = async () => {
    const next = await requestNotificationPermission();
    setPerm(next);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig({
      enabled,
      timeHHMM,
      intervalMinutes: scheduleType === 'interval' ? Math.max(1, intervalMinutes) : 0,
      customMessage: customMessage.trim() || t.reminders.defaultMessage,
      lastTriggeredAt: scheduleType === 'interval' ? Date.now() : config.lastTriggeredAt,
    });
    setFeedback(t.reminders.savedToast);
  };

  const handleTest = () => {
    onTestNotification(customMessage.trim() || t.reminders.defaultMessage);
    setFeedback(t.reminders.testSent);
  };

  const permLabel =
    perm === 'granted'
      ? t.reminders.granted
      : perm === 'denied'
      ? t.reminders.denied
      : perm === 'default'
      ? t.reminders.defaultStatus
      : t.reminders.unsupported;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reminders-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 sm:items-center sm:p-4"
    >
      <div className="max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-slate-200 bg-white px-5 pb-8 pt-3 sm:rounded-xl sm:p-6 dark:border-slate-800 dark:bg-[#111827]">
        <div
          aria-hidden="true"
          className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700 sm:hidden"
        />
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2 id="reminders-title" className="text-lg font-bold text-slate-900 dark:text-slate-50">
              {t.reminders.title}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              {t.reminders.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.reminders.close}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Permission Status */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div>
            <span className="text-slate-500 dark:text-slate-400">{t.reminders.permissionStatus}: </span>
            <strong
              className={
                perm === 'granted'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : perm === 'denied'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-slate-900 dark:text-slate-100'
              }
            >
              {permLabel}
            </strong>
          </div>
          {perm === 'default' && (
            <button
              type="button"
              onClick={handleRequestPerm}
              className="rounded-md bg-sky-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
            >
              {t.reminders.requestPermission}
            </button>
          )}
        </div>

        <form onSubmit={handleSave} className="mt-4 space-y-4">
          <label className="flex items-center justify-between rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm font-medium text-slate-800 dark:border-slate-800 dark:text-slate-200 cursor-pointer">
            <span>{t.reminders.enableLabel}</span>
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="h-4 w-4 accent-sky-600"
            />
          </label>

          <div>
            <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.reminders.scheduleType}
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setScheduleType('daily')}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                  scheduleType === 'daily'
                    ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {t.reminders.dailyAt}
              </button>
              <button
                type="button"
                onClick={() => setScheduleType('interval')}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                  scheduleType === 'interval'
                    ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                    : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {t.reminders.everyMinutes}
              </button>
            </div>
          </div>

          {scheduleType === 'daily' ? (
            <div>
              <label htmlFor="reminder-time" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.reminders.timeLabel}
              </label>
              <input
                id="reminder-time"
                type="time"
                value={timeHHMM}
                onChange={(e) => setTimeHHMM(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          ) : (
            <div>
              <label htmlFor="reminder-interval" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                {t.reminders.intervalLabel}
              </label>
              <input
                id="reminder-interval"
                type="number"
                min={1}
                max={720}
                value={intervalMinutes}
                onChange={(e) => setIntervalMinutes(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          )}

          <div>
            <label htmlFor="reminder-msg" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              {t.reminders.messageLabel}
            </label>
            <input
              id="reminder-msg"
              type="text"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          {feedback && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <Check className="h-3.5 w-3.5" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={handleTest}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.reminders.testBtn}</span>
            </button>

            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
            >
              <Bell className="h-3.5 w-3.5" />
              <span>{t.reminders.saveBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
