import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  User,
  KeyRound,
  LogOut,
  LayoutDashboard,
  FileText,
  Camera,
  Calendar,
  BarChart3,
  Users,
  Award,
  CheckCircle2,
  Settings,
  ArrowRight,
} from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { formatDateTime } from '../utils/dateTime';
import {
  NOTIF_EVENT,
  fetchAdminNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../utils/notifications';

const ROLE_QUICK_LINKS = {
  admin: [
    { group: 'Sections', label: 'Dashboard Overview', tab: 'overview', path: '/dashboard/admin', icon: LayoutDashboard },
    { group: 'Sections', label: 'Manage Users', tab: 'users', path: '/dashboard/admin', icon: Users },
    { group: 'Exams & Security', label: 'All Exams', tab: 'exams', path: '/dashboard/admin', icon: FileText },
    { group: 'Exams & Security', label: 'Live Proctoring', tab: 'proctoring', path: '/dashboard/admin', icon: Camera },
    { group: 'Community', label: 'Events', tab: 'events', path: '/dashboard/admin', icon: Calendar },
    { group: 'Account & System', label: 'Admin Profile', tab: 'settings', path: '/dashboard/admin', icon: Settings },
    { group: 'Account & System', label: 'Notifications', tab: 'notifications', path: '/dashboard/admin/notifications', icon: Bell },
  ],
  teacher: [
    { group: 'Sections', label: 'Dashboard Overview', tab: 'dashboard', path: '/dashboard/teacher', icon: LayoutDashboard },
    { group: 'Exams & Grading', label: 'Academic Exams', tab: 'academic_exams', path: '/dashboard/teacher', icon: FileText },
    { group: 'Exams & Grading', label: 'Event Exams', tab: 'event_exams', path: '/dashboard/teacher', icon: FileText },
    { group: 'Exams & Grading', label: 'Exam Results', tab: 'exam_results', path: '/dashboard/teacher', icon: Award },
    { group: 'Monitoring', label: 'Proctoring', tab: 'proctoring', path: '/dashboard/teacher', icon: Camera },
    { group: 'Community', label: 'Events', tab: 'events', path: '/dashboard/teacher', icon: Calendar },
    { group: 'Account', label: 'My Profile', tab: 'profile', path: '/dashboard/teacher', icon: User },
  ],
  student: [
    { group: 'Sections', label: 'Dashboard Overview', tab: 'dashboard', path: '/dashboard/student', icon: LayoutDashboard },
    { group: 'Exams & Learning', label: 'My Exams', tab: 'exams', path: '/dashboard/student', icon: FileText },
    { group: 'Exams & Learning', label: 'Subject Insights', tab: 'insights', path: '/dashboard/student?tab=insights', icon: BarChart3 },
    { group: 'Exams & Learning', label: 'My Results', tab: 'results', path: '/dashboard/student', icon: CheckCircle2 },
    { group: 'Community', label: 'Events', tab: 'events', path: '/dashboard/student', icon: Calendar },
    { group: 'Account', label: 'Student Profile', tab: 'profile', path: '/dashboard/student', icon: Settings },
  ],
};

export default function TopMenu({ pageName, rightContent, onSelectTab, searchItems = [] }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = user.role || 'student';

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (role !== 'admin') return;
    const sync = async () => {
      const data = await fetchAdminNotifications();
      setNotifications(data);
    };
    sync();
    const interval = setInterval(sync, 15000);
    window.addEventListener(NOTIF_EVENT, sync);
    return () => {
      clearInterval(interval);
      window.removeEventListener(NOTIF_EVENT, sync);
    };
  }, [role]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const groupedResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const sectionItems = (ROLE_QUICK_LINKS[role] || ROLE_QUICK_LINKS.student).filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );

    const dynamicItems = searchItems.filter(
      (item) =>
        item.label?.toLowerCase().includes(q) ||
        item.group?.toLowerCase().includes(q)
    );

    const adminNotifItems =
      role === 'admin'
        ? notifications
          .filter(
            (n) =>
              n.title.toLowerCase().includes(q) ||
              n.category.toLowerCase().includes(q)
          )
          .slice(0, 3)
          .map((n) => ({
            group: 'Notifications',
            label: n.title,
            path: '/dashboard/admin/notifications',
            tab: null,
            icon: Bell,
          }))
        : [];

    const combined = [...sectionItems, ...dynamicItems, ...adminNotifItems];

    return combined.reduce((acc, item) => {
      if (!acc[item.group]) acc[item.group] = [];
      acc[item.group].push(item);
      return acc;
    }, {});
  }, [query, role, searchItems, notifications]);

  const handleSelectResult = (item) => {
    setQuery('');
    setSearchFocused(false);
    if (item.tab && onSelectTab) {
      onSelectTab(item.tab);
    } else if (item.path) {
      navigate(item.path);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <header className="hidden lg:flex sticky top-4 z-30 card-3d px-5 py-3 mb-5 items-center justify-between gap-4">
      {/* Left: Page Title + Role Pill */}
      <div className="flex items-center gap-3 shrink-0">
        <h2 className="font-josefin text-lg font-bold text-gray-900 dark:text-white capitalize tracking-tight">
          {pageName ? pageName.replace(/_/g, ' ') : 'Dashboard'}
        </h2>
        <span className="px-2.5 py-0.5 rounded-full bg-[#FF6347]/15 text-[#FF6347] font-fredoka text-[11px] font-semibold capitalize">
          {role}
        </span>
      </div>

      {/* Center: Active Global Search Bar with Category-Wise Grouped Dropdown */}
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sections, exams, tools..."
          className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 dark:bg-gray-900/80 border border-gray-200 dark:border-gray-700 text-sm font-nunito text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF6347]/40 focus:border-[#FF6347] transition-all"
        />

        {searchFocused && groupedResults && (
          <div className="absolute left-0 right-0 mt-2.5 card-3d p-3 z-40 max-h-80 overflow-y-auto space-y-2.5">
            {Object.keys(groupedResults).length === 0 ? (
              <p className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">
                No matching results found.
              </p>
            ) : (
              Object.entries(groupedResults).map(([group, items]) => (
                <div key={group}>
                  <p className="px-2 pb-1 text-[10px] font-josefin font-bold uppercase tracking-wider text-gray-400">
                    {group}
                  </p>
                  {items.map((item, idx) => {
                    const ItemIcon = item.icon || FileText;
                    return (
                      <button
                        key={`${group}-${item.label}-${idx}`}
                        type="button"
                        onMouseDown={() => handleSelectResult(item)}
                        className="w-full text-left px-2.5 py-2 rounded-xl text-sm font-josefin font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/70 flex items-center justify-between gap-2.5 transition-colors"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <ItemIcon className="w-4 h-4 text-[#FF6347] shrink-0" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Right: Optional rightContent + Admin-Only Notifications + Dark/Light Toggle + Icon-Only Avatar Dropdown */}
      <div className="flex items-center gap-2.5 shrink-0">
        {rightContent && <div className="flex items-center">{rightContent}</div>}

        {/* Notifications Bell — Restricted to Admin Only */}
        {role === 'admin' && (
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((p) => !p);
                setAvatarOpen(false);
              }}
              aria-label="Admin Notifications"
              className="tomato-btn-outline !p-2.5 !rounded-xl relative"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FF6347] text-white font-fredoka text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-gray-800">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setNotifOpen(false)}
                />
                <div className="absolute right-0 mt-3 w-80 card-3d p-3 z-20 space-y-2.5">
                  <div className="flex items-center justify-between px-1">
                    <p className="font-josefin font-bold text-xs uppercase tracking-wider text-gray-400">
                      Admin Notifications
                    </p>
                    {unreadCount > 0 && (
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-[11px] font-fredoka font-semibold text-[#FF6347] hover:underline"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="space-y-1.5 max-h-64 overflow-y-auto">
                    {notifications.slice(0, 4).map((n) => (
                      <button
                        key={n._id}
                        type="button"
                        onClick={() => {
                          markNotificationRead(n._id);
                          setNotifOpen(false);
                          if (onSelectTab) {
                            onSelectTab('notifications');
                          } else {
                            navigate('/dashboard/admin/notifications');
                          }
                        }}
                        className={`w-full text-left p-2.5 rounded-xl text-xs space-y-0.5 transition-colors ${!n.read
                          ? 'bg-[#FF6347]/10 hover:bg-[#FF6347]/15 border border-[#FF6347]/20'
                          : 'bg-gray-50 dark:bg-gray-900/70 hover:bg-gray-100 dark:hover:bg-gray-800'
                          }`}
                      >
                        <p className="text-gray-800 dark:text-gray-200 font-semibold line-clamp-1">
                          {n.title}
                        </p>
                        <p className="text-gray-500 dark:text-gray-400 line-clamp-1">
                          {n.message}
                        </p>
                        <p className="text-[10px] text-gray-400 font-quantico">
                          {formatDateTime(n.created_at)}
                        </p>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setNotifOpen(false);
                      if (onSelectTab) {
                        onSelectTab('notifications');
                      } else {
                        navigate('/dashboard/admin/notifications');
                      }
                    }}
                    className="tomato-btn w-full !py-2 text-xs"
                  >
                    <span>View All Notifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        )}

        <ThemeToggle />

        {/* Icon-Only Avatar Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setAvatarOpen((p) => !p);
              setNotifOpen(false);
            }}
            aria-label="Account menu"
            title={user.name || 'Account'}
            className="tomato-btn !p-2.5 !rounded-xl"
          >
            <User className="w-4 h-4" />
          </button>

          {avatarOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setAvatarOpen(false)}
              />
              <div className="absolute right-0 mt-3 w-52 card-3d p-2 z-20 space-y-1">
                <div className="px-3 py-2 border-b border-gray-200/80 dark:border-gray-700/80">
                  <p className="font-josefin font-bold text-xs text-gray-900 dark:text-white truncate">
                    {user.name || 'User'}
                  </p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
                    {user.email || `Role: ${role}`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAvatarOpen(false);
                    const profileTab = role === 'admin' ? 'settings' : 'profile';
                    if (onSelectTab) {
                      onSelectTab(profileTab);
                    } else {
                      navigate(`/dashboard/${role}`);
                    }
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-josefin font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700/70"
                >
                  <KeyRound className="w-4 h-4 text-[#FF6347]" />
                  <span>Credentials</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAvatarOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-josefin font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
