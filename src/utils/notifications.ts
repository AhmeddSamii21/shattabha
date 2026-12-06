export const NOTIFICATIONS_STORAGE_KEY = 'shattabha-notifications';
export const NOTIFICATIONS_EVENT_NAME = 'shattabha-notifications-changed';

export type NotificationType = 'booking' | 'visit' | 'quote' | 'tracking' | 'message' | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  titleAr: string;
  titleEn: string;
  messageAr: string;
  messageEn: string;
  read: boolean;
  timestamp: number;
  // Legacy fields kept for notifications stored by older builds.
  title?: string;
  message?: string;
  time?: string;
}

export type NewNotification = Omit<AppNotification, 'id' | 'read' | 'timestamp'> & {
  id?: string;
  read?: boolean;
  timestamp?: number;
};

const isNotification = (value: unknown): value is AppNotification =>
  typeof value === 'object' && value !== null && typeof (value as { id?: unknown }).id === 'string';

export const readNotifications = (): AppNotification[] => {
  try {
    const raw = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isNotification) : [];
  } catch {
    return [];
  }
};

export const writeNotifications = (list: AppNotification[]): void => {
  try {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Storage unavailable: the in-memory list still updates via the event below.
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(NOTIFICATIONS_EVENT_NAME));
  }
};

export const addNotification = (input: NewNotification): AppNotification => {
  const notification: AppNotification = {
    ...input,
    id: input.id ?? `notif-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    read: input.read ?? false,
    timestamp: input.timestamp ?? Date.now()
  };
  writeNotifications([notification, ...readNotifications()]);
  return notification;
};

export const getUnreadCount = (): number => readNotifications().filter((n) => !n.read).length;

export const toggleNotificationRead = (id: string): AppNotification[] => {
  const updated = readNotifications().map((n) => (n.id === id ? { ...n, read: !n.read } : n));
  writeNotifications(updated);
  return updated;
};

export const markAllNotificationsRead = (): AppNotification[] => {
  const updated = readNotifications().map((n) => ({ ...n, read: true }));
  writeNotifications(updated);
  return updated;
};

export const deleteNotification = (id: string): AppNotification[] => {
  const updated = readNotifications().filter((n) => n.id !== id);
  writeNotifications(updated);
  return updated;
};

export const notificationTitleOf = (n: AppNotification, isEn: boolean): string =>
  (isEn ? n.titleEn : n.titleAr) || n.title || (isEn ? 'Notification' : 'إشعار');

export const notificationMessageOf = (n: AppNotification, isEn: boolean): string =>
  (isEn ? n.messageEn : n.messageAr) || n.message || '';

export const formatNotificationTime = (timestamp: number | undefined, isEn: boolean, fallback?: string): string => {
  if (!timestamp || !Number.isFinite(timestamp)) return fallback ?? '';
  try {
    return new Date(timestamp).toLocaleString(isEn ? 'en-US' : 'ar-EG', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return fallback ?? '';
  }
};

export const createDemoNotifications = (): AppNotification[] => {
  const now = Date.now();
  return [
    {
      id: 'notif-demo-1',
      type: 'booking',
      titleAr: 'تأكيد الحجز',
      titleEn: 'Booking Confirmation',
      messageAr:
        'مرحباً من شطّبها!\nتم تأكيد حجزك مع استوديو بيتك.\nرقم الحجز: SH-DEMO-1001\nسيتواصل معك فريقنا قريباً لتأكيد التفاصيل.',
      messageEn:
        'Hello from Shattabha!\nYour booking with Studio Betek is confirmed.\nBooking ref: SH-DEMO-1001\nOur team will contact you soon to confirm the details.',
      read: false,
      timestamp: now - 60 * 60 * 1000
    },
    {
      id: 'notif-demo-2',
      type: 'tracking',
      titleAr: 'تحديثات التتبع',
      titleEn: 'Tracking Updates',
      messageAr:
        'مرحباً من شطّبها!\nشحنتك SH-1001 وصلت إلى مرحلة "في الطريق".\nالتسليم المتوقع: خلال 3-5 أيام عمل.',
      messageEn:
        'Hello from Shattabha!\nYour shipment SH-1001 reached the "In Transit" stage.\nEstimated delivery: within 3-5 business days.',
      read: true,
      timestamp: now - 2 * 60 * 60 * 1000
    },
    {
      id: 'notif-demo-3',
      type: 'system',
      titleAr: 'تنبيهات النظام',
      titleEn: 'System Alerts',
      messageAr: 'مرحباً من شطّبها!\nشكراً لتسجيلك في منصة شطبها! استمتع بتجربة التصميم الداخلي.',
      messageEn: 'Hello from Shattabha!\nThank you for joining Shattabha! Enjoy the interior design experience.',
      read: true,
      timestamp: now - 24 * 60 * 60 * 1000
    }
  ];
};
