import React, { useCallback, useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import {
  type AppNotification,
  NOTIFICATIONS_EVENT_NAME,
  createDemoNotifications,
  deleteNotification,
  formatNotificationTime,
  markAllNotificationsRead,
  notificationMessageOf,
  notificationTitleOf,
  readNotifications,
  toggleNotificationRead,
  writeNotifications
} from '../utils/notifications';

interface NotificationsProps {
  onNavigate: (route: string) => void;
}

const SETTINGS_STORAGE_KEY = 'shattabha-notification-settings';

const renderTypeIcon = (type: string) => {
  switch (type) {
    case 'tracking':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      );
    case 'booking':
    case 'visit':
    case 'quote':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      );
    case 'message':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      );
  }
};

export const Notifications: React.FC<NotificationsProps> = () => {
  const { t, num, notifications, isEn } = useI18n();
  const [notificationsList, setNotificationsList] = useState<AppNotification[]>(() => readNotifications());
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) return { push: true, email: true, sms: false, ...JSON.parse(stored) };
    } catch {
      // Ignore malformed settings.
    }
    return { push: true, email: true, sms: false };
  });

  // Seed demo notifications only on the very first visit (never after the user deletes them).
  useEffect(() => {
    if (localStorage.getItem('shattabha-notifications') === null) {
      writeNotifications(createDemoNotifications());
      setNotificationsList(readNotifications());
    }
  }, []);

  // Keep the list in sync with bookings / quote acceptances / other tabs.
  useEffect(() => {
    const sync = () => setNotificationsList(readNotifications());
    window.addEventListener(NOTIFICATIONS_EVENT_NAME, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(NOTIFICATIONS_EVENT_NAME, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setNotificationsList(markAllNotificationsRead());
  }, []);

  const handleToggleRead = useCallback((id: string) => {
    setNotificationsList(toggleNotificationRead(id));
  }, []);

  const handleDelete = useCallback((id: string) => {
    setNotificationsList(deleteNotification(id));
  }, []);

  const filteredNotifications = notificationsList.filter((n) => (filter === 'unread' ? !n.read : true));
  const unreadCount = notificationsList.filter((n) => !n.read).length;

  const notificationTypes = [
    { id: 'tracking', label: notifications('trackingUpdates') },
    { id: 'booking', label: notifications('bookingConfirmations') },
    { id: 'message', label: notifications('newMessages') },
    { id: 'system', label: notifications('systemAlerts') }
  ];

  if (isSettingsOpen) {
    return (
      <div className="page-content">
        <div className="container">
          <div className="glass-card">
            <div className="modal-header">
              <h2>{notifications('notificationSettings')}</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setIsSettingsOpen(false)}
                aria-label={t('إغلاق', 'Close')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {(['push', 'email', 'sms'] as const).map((key) => (
              <div key={key} className="settings-section">
                <h3>{notifications(key)}</h3>
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={settings[key]}
                    onChange={(e) => setSettings({ ...settings, [key]: e.target.checked })}
                  />
                  <span className="toggle-slider" />
                </label>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                try {
                  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
                } catch {
                  // Ignore storage errors.
                }
                setIsSettingsOpen(false);
              }}
            >
              {notifications('save')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content">
      <div className="container">
        <h1>{notifications('title')}</h1>
        <p>{notifications('subtitle')}</p>

        <div className="demo-notice" role="note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          <span>
            {t(
              'إشعارات تجريبية — الإرسال الحقيقي عبر واتساب يحتاج باك إند',
              'Demo notifications — real WhatsApp delivery requires a backend'
            )}
          </span>
        </div>

        <div className="notifications-header">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              {notifications('all')} ({num(notificationsList.length)})
            </button>
            <button
              className={`filter-tab ${filter === 'unread' ? 'active' : ''}`}
              onClick={() => setFilter('unread')}
            >
              {notifications('unread')} ({num(unreadCount)})
            </button>
          </div>

          {unreadCount > 0 && (
            <button className="btn btn-outline" onClick={handleMarkAllRead}>
              {notifications('markAllRead')}
            </button>
          )}
        </div>

        <div className="notifications-list">
          {filteredNotifications.length === 0 ? (
            <div className="no-notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <p>{notifications('noNotifications')}</p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const title = notificationTitleOf(notification, isEn);
              const message = notificationMessageOf(notification, isEn);
              const time = formatNotificationTime(notification.timestamp, isEn, notification.time);
              return (
                <div
                  key={notification.id}
                  className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                >
                  <div className="notification-content">
                    <div className="notification-icon">{renderTypeIcon(notification.type)}</div>
                    <div className="notification-text">
                      <h4>{title}</h4>
                      <p className="notification-message">{message}</p>
                      <div className="notification-meta">
                        <span className="notification-time">{time}</span>
                        <span className={`notification-status ${notification.read ? 'is-read' : 'is-unread'}`}>
                          {notification.read ? t('مقروء', 'Read') : t('غير مقروء', 'Unread')}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="notification-actions">
                    {!notification.read && (
                      <button
                        type="button"
                        className="action-btn read-btn"
                        onClick={() => handleToggleRead(notification.id)}
                        title={t('تحديد كمقروء', 'Mark as read')}
                        aria-label={t('تحديد كمقروء', 'Mark as read')}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </button>
                    )}
                    <button
                      type="button"
                      className="action-btn delete-btn"
                      onClick={() => handleDelete(notification.id)}
                      title={t('حذف', 'Delete')}
                      aria-label={t('حذف', 'Delete')}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="notifications-footer">
          <div className="notification-types">
            {notificationTypes.map((type) => (
              <div key={type.id} className="type-item">
                {renderTypeIcon(type.id)}
                <span>{type.label}</span>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setIsSettingsOpen(true)}
          >
            {notifications('notificationSettings')}
          </button>
        </div>
      </div>
    </div>
  );
};
