import React, { useState, useEffect } from 'react';
import { useI18n } from '../i18n';

interface NotificationsProps {
  onNavigate: (route: string) => void;
}

export const Notifications: React.FC<NotificationsProps> = () => {
  const { notifications } = useI18n();
  const [notificationsList, setNotificationsList] = useState<any[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [settings, setSettings] = useState({
    push: true,
    email: true,
    sms: false
  });

  // Load notifications from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('shattabha-notifications');
    if (stored) {
      setNotificationsList(JSON.parse(stored));
    }
  }, []);

  // Mark all as read
  const handleMarkAllRead = () => {
    const updated = notificationsList.map(n => ({ ...n, read: true }));
    setNotificationsList(updated);
    localStorage.setItem('shattabha-notifications', JSON.stringify(updated));
  };

  // Toggle notification read status
  const toggleRead = (id: string) => {
    const updated = notificationsList.map(n =>
      n.id === id ? { ...n, read: !n.read } : n
    );
    setNotificationsList(updated);
    localStorage.setItem('shattabha-notifications', JSON.stringify(updated));
  };

  // Delete notification
  const deleteNotification = (id: string) => {
    const updated = notificationsList.filter(n => n.id !== id);
    setNotificationsList(updated);
    localStorage.setItem('shattabha-notifications', JSON.stringify(updated));
  };

  // Filter notifications
  const filteredNotifications = notificationsList.filter(n => {
    if (filter === 'unread') return !n.read;
    return true;
  });

  const unreadCount = notificationsList.filter(n => !n.read).length;

  // Generate sample notifications for demo
  const generateDemoNotifications = () => {
    const demoNotifications = [
      {
        id: 'notif-demo-1',
        type: 'booking',
        title: notifications('bookingConfirmations'),
        message: 'تم تأكيد حجزك مع استوديو بيتك. سيتم التواصل معك قريباً لتأكيد التفاصيل.',
        read: false,
        time: '10:30 AM',
        timestamp: Date.now() - 3600000
      },
      {
        id: 'notif-demo-2',
        type: 'tracking',
        title: notifications('trackingUpdates'),
        message: 'شحنتك SH-1001 وصلت إلى مرحلة "في الطريق". توقيت التسليم المتوقع: 2026-12-10.',
        read: true,
        time: '09:15 AM',
        timestamp: Date.now() - 7200000
      },
      {
        id: 'notif-demo-3',
        type: 'system',
        title: notifications('systemAlerts'),
        message: 'شكراً لتسجيلك في منصة شطبها! استمتع بتجربة التصميم الداخلي.',
        read: true,
        time: 'Yesterday',
        timestamp: Date.now() - 86400000
      }
    ];
    setNotificationsList(demoNotifications);
    localStorage.setItem('shattabha-notifications', JSON.stringify(demoNotifications));
  };

  // Load demo notifications on first visit
  useEffect(() => {
    if (notificationsList.length === 0) {
      generateDemoNotifications();
    }
  }, [notificationsList.length]);

  const notificationTypes = [
    { id: 'tracking', label: notifications('trackingUpdates'), icon: 'truck' },
    { id: 'booking', label: notifications('bookingConfirmations'), icon: 'calendar' },
    { id: 'message', label: notifications('newMessages'), icon: 'message' },
    { id: 'system', label: notifications('systemAlerts'), icon: 'bell' }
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
                aria-label="Close"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="settings-section">
              <h3>{notifications('push')}</h3>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.push}
                  onChange={(e) => setSettings({ ...settings, push: e.target.checked })}
                />
                <span className="toggle-slider" />
              </label>
            </div>

            <div className="settings-section">
              <h3>{notifications('email')}</h3>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.email}
                  onChange={(e) => setSettings({ ...settings, email: e.target.checked })}
                />
                <span className="toggle-slider" />
              </label>
            </div>

            <div className="settings-section">
              <h3>{notifications('sms')}</h3>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={settings.sms}
                  onChange={(e) => setSettings({ ...settings, sms: e.target.checked })}
                />
                <span className="toggle-slider" />
              </label>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                localStorage.setItem('shattabha-notification-settings', JSON.stringify(settings));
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

        <div className="notifications-header">
          <div className="filter-tabs">
            <button
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              {notifications('all')} ({notificationsList.length})
            </button>
            <button
              className={`filter-tab ${filter === 'unread' ? 'active' : ''}`}
              onClick={() => setFilter('unread')}
            >
              {notifications('unread')} ({unreadCount})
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
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-item ${notification.read ? 'read' : 'unread'}`}
              >
                <div className="notification-content">
                  <div className="notification-icon">
                    {notification.type === 'tracking' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                    )}
                    {notification.type === 'booking' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    )}
                    {notification.type === 'message' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    )}
                    {notification.type === 'system' && (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                      </svg>
                    )}
                  </div>
                  <div className="notification-text">
                    <h4>{notification.title}</h4>
                    <p>{notification.message}</p>
                    <span className="notification-time">{notification.time}</span>
                  </div>
                </div>
                <div className="notification-actions">
                  {!notification.read && (
                    <button
                      type="button"
                      className="action-btn read-btn"
                      onClick={() => toggleRead(notification.id)}
                      title="Mark as read"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </button>
                  )}
                  <button
                    type="button"
                    className="action-btn delete-btn"
                    onClick={() => deleteNotification(notification.id)}
                    title="Delete"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="notifications-footer">
          <div className="notification-types">
            {notificationTypes.map((type) => (
              <div key={type.id} className="type-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {type.icon === 'truck' && (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  )}
                  {type.icon === 'calendar' && (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  )}
                  {type.icon === 'message' && (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  )}
                  {type.icon === 'bell' && (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  )}
                </svg>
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
