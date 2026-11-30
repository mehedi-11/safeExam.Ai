import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Bell,
  CheckCheck,
  Trash2,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import TopMenu from '../components/TopMenu';
import { formatDateTime } from '../utils/dateTime';
import {
  NOTIF_EVENT,
  clearReadNotifications,
  deleteNotification,
  fetchAdminNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../utils/notifications';

const SEVERITY_CONFIG = {
  error: {
    icon: ShieldAlert,
    badge: 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-400',
    iconBox: 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400',
  },
  warning: {
    icon: AlertTriangle,
    badge: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
    iconBox: 'bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400',
  },
  success: {
    icon: CheckCircle2,
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400',
    iconBox: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400',
  },
};

export default function AdminNotifications({ embedded = false }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const sync = async () => {
      const data = await fetchAdminNotifications();
      if (active) {
        setNotifications(data);
        setLoading(false);
      }
    };
    sync();
    window.addEventListener(NOTIF_EVENT, sync);
    return () => {
      active = false;
      window.removeEventListener(NOTIF_EVENT, sync);
    };
  }, []);

  const content = (
    <div className="space-y-5 animate-fade-in">
      {/* Simple Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Bell className="w-5 h-5 text-[#FF6347]" />
          <h3 className="font-josefin font-bold text-lg text-gray-900 dark:text-white">
            Notifications
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="tomato-btn-outline !py-1.5 !px-3 text-xs"
          >
            <CheckCheck size={14} className="text-emerald-500" />
            <span>Mark All Read</span>
          </button>
          <button
            type="button"
            onClick={clearReadNotifications}
            className="tomato-btn-outline !py-1.5 !px-3 text-xs hover:!text-red-500"
          >
            <Trash2 size={14} />
            <span>Clear Read</span>
          </button>
        </div>
      </div>

      {/* Simple Notification List */}
      <div className="space-y-3">
        {loading ? (
          <div className="p-8 text-center text-sm text-gray-500">Loading notifications...</div>
        ) : notifications.length === 0 ? (
          <div className="p-8 text-center rounded-2xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
            <Bell className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="font-josefin font-semibold text-sm text-gray-700 dark:text-gray-300">
              No notifications yet
            </p>
          </div>
        ) : (
          notifications.map((n) => {
            const cfg = SEVERITY_CONFIG[n.severity] || SEVERITY_CONFIG.success;
            const SevIcon = cfg.icon;
            return (
              <div
                key={n._id}
                className={`card-3d p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  !n.read ? 'border-l-4 border-l-[#FF6347]' : 'opacity-80'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${cfg.iconBox}`}>
                    <SevIcon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-josefin font-bold text-sm text-gray-900 dark:text-white">
                        {n.title}
                      </h4>
                      <span className={`px-2 py-0.5 rounded-full font-fredoka text-[10px] font-semibold ${cfg.badge}`}>
                        {n.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      {n.message}
                    </p>
                    <p className="text-[11px] text-gray-400 font-quantico">
                      {formatDateTime(n.created_at)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {!n.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n._id)}
                      className="tomato-btn-outline !py-1 !px-2.5 text-xs"
                    >
                      <CheckCheck size={13} className="text-emerald-500" />
                      <span>Read</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteNotification(n._id)}
                    aria-label="Delete notification"
                    className="p-1.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  if (embedded) return content;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 p-4 sm:p-6 transition-colors duration-200">
      <div className="max-w-5xl mx-auto space-y-6">
        <TopMenu
          pageName="Notifications"
          rightContent={
            <Link to="/dashboard/admin" className="tomato-btn-outline !py-2 !px-3.5 text-xs">
              <ArrowLeft size={15} />
              <span>Dashboard</span>
            </Link>
          }
        />
        <div className="card-3d p-6">{content}</div>
      </div>
    </div>
  );
}
