import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Info, CheckCircle2, Bell } from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import type { Alert } from '@/types';

interface NotificationsPanelProps {
  open: boolean;
  onClose: () => void;
}

const alertIcons: Record<Alert['type'], React.ReactNode> = {
  critical: <AlertTriangle size={16} className="text-red-500" />,
  warning: <AlertTriangle size={16} className="text-amber-500" />,
  info: <Info size={16} className="text-blue-500" />,
  success: <CheckCircle2 size={16} className="text-emerald-500" />,
};

function formatTime(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;
  return new Date(iso).toLocaleDateString();
}

export const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ open, onClose }) => {
  const { alerts, markAlertRead } = useAppStore();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const unread = alerts.filter((a) => !a.read);

  return (
    <div ref={panelRef} className="notifications-panel" role="dialog" aria-label="Notifications">
      <div className="notifications-panel__header">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-agreon-500" />
          <h3 className="notifications-panel__title">Notifications</h3>
          {unread.length > 0 && (
            <span className="notifications-panel__badge">{unread.length}</span>
          )}
        </div>
        {unread.length > 0 && (
          <button
            type="button"
            className="notifications-panel__mark-all"
            onClick={() => unread.forEach((a) => markAlertRead(a.id))}
          >
            Mark all read
          </button>
        )}
      </div>

      <ul className="notifications-panel__list">
        {alerts.length === 0 && (
          <li className="notifications-panel__empty">No notifications</li>
        )}
        {alerts.map((alert) => (
          <li key={alert.id}>
            <Link
              to={alert.fieldId ? `/fields/${alert.fieldId}` : '/'}
              className={`notifications-panel__item ${!alert.read ? 'notifications-panel__item--unread' : ''}`}
              onClick={() => {
                markAlertRead(alert.id);
                onClose();
              }}
            >
              <span className="notifications-panel__icon">{alertIcons[alert.type]}</span>
              <div className="min-w-0 flex-1">
                <p className="notifications-panel__item-title">{alert.title}</p>
                <p className="notifications-panel__item-msg">{alert.message}</p>
                <p className="notifications-panel__item-time">{formatTime(alert.timestamp)}</p>
              </div>
              {!alert.read && <span className="notifications-panel__dot" aria-hidden="true" />}
            </Link>
          </li>
        ))}
      </ul>

      <div className="notifications-panel__footer">
        <Link to="/" className="notifications-panel__footer-link" onClick={onClose}>
          View dashboard
        </Link>
      </div>
    </div>
  );
};
