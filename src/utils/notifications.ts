import { StudyReminderConfig } from '../types/chemistry';

export type NotificationPermissionState = 'granted' | 'denied' | 'default' | 'unsupported';

export function getNotificationPermissionState(): NotificationPermissionState {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

export async function requestNotificationPermission(): Promise<NotificationPermissionState> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return Notification.permission || 'unsupported';
  }
}

export async function dispatchLocalNotification(
  title: string,
  body: string,
  onFallbackToast?: (title: string, body: string) => void
): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  if ('Notification' in window && Notification.permission === 'granted') {
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && typeof reg.showNotification === 'function') {
          await reg.showNotification(title, {
            body,
            icon: './pwa-192x192.png',
            badge: './pwa-192x192.png',
            tag: 'atomia-study-reminder',
          });
          return true;
        }
      }
      new Notification(title, {
        body,
        icon: './pwa-192x192.png',
      });
      return true;
    } catch {
      onFallbackToast?.(title, body);
      return false;
    }
  }

  onFallbackToast?.(title, body);
  return false;
}

export function isReminderDue(config: StudyReminderConfig, nowMs: number): boolean {
  if (!config.enabled) return false;

  if (config.intervalMinutes > 0) {
    const intervalMs = config.intervalMinutes * 60 * 1000;
    if (!config.lastTriggeredAt) return false;
    return nowMs - config.lastTriggeredAt >= intervalMs;
  }

  // Daily fixed time check (HH:MM)
  const [hhStr, mmStr] = config.timeHHMM.split(':');
  const hh = Number(hhStr);
  const mm = Number(mmStr);
  if (Number.isNaN(hh) || Number.isNaN(mm)) return false;

  const now = new Date(nowMs);
  if (now.getHours() === hh && now.getMinutes() === mm) {
    if (!config.lastTriggeredAt) return true;
    const lastDate = new Date(config.lastTriggeredAt);
    const sameDay =
      lastDate.getFullYear() === now.getFullYear() &&
      lastDate.getMonth() === now.getMonth() &&
      lastDate.getDate() === now.getDate();
    return !sameDay;
  }

  return false;
}
