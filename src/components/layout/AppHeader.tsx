import { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  Sun,
  Moon,
  Menu,
  HelpCircle,
  ChevronRight,
  LogOut,
  Shield,
  Check,
} from 'lucide-react';
import { findBreadcrumb } from '@/src/config/navigation';
import { useAppDispatch, useAppSelector } from '@/src/store';
import {
  toggleTheme,
  setMobileSidebarOpen,
  setGlobalSearchOpen,
  markNotificationRead,
  markAllNotificationsRead,
  switchRole,
} from '@/src/store/appSlice';
import { cn } from '@/src/lib/utils';
import type { UserProfile } from '@/src/types/wms';
import { toast } from 'sonner';

const ROLES: UserProfile['role'][] = [
  'Super Admin',
  'Warehouse Manager',
  'Operations Lead',
  'QC Inspector',
  'Client Viewer',
];

export function AppHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { theme, notifications, currentUser } = useAppSelector((s) => s.app);

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const crumbs = findBreadcrumb(location.pathname);
  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dispatch(setGlobalSearchOpen(true));
      }
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [dispatch]);

  return (
    <header className="sticky top-0 z-30 h-14 flex items-center justify-between gap-4 px-4 lg:px-6 bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 shrink-0">
      {/* Left: Mobile trigger + Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={() => dispatch(setMobileSidebarOpen(true))}
          className="lg:hidden p-1.5 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav className="flex items-center gap-1.5 text-[13px] min-w-0 overflow-hidden" aria-label="Breadcrumb">
          {crumbs.map((c, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <span key={`${c.label}-${idx}`} className="flex items-center gap-1.5 min-w-0">
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
                {c.path && !isLast ? (
                  <Link
                    to={c.path}
                    className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 whitespace-nowrap shrink-0"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span
                    className={cn(
                      'truncate whitespace-nowrap',
                      isLast
                        ? 'font-semibold text-slate-900 dark:text-slate-100'
                        : 'text-slate-500 dark:text-slate-400'
                    )}
                  >
                    {c.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>
      </div>

      {/* Right: Global Search + Notifications + Theme + Profile */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => dispatch(setGlobalSearchOpen(true))}
          className="hidden md:flex items-center gap-2.5 h-8 w-56 lg:w-64 px-2.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-md hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate flex-1 text-left">Search orders, SKUs, bins...</span>
          <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500">
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => toast.info('Nexora Help Center', { description: 'Keyboard shortcuts: Cmd/Ctrl + K to jump to any module or record.' })}
          className="hidden sm:inline-flex p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          title="Help center"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            className="relative p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[14px] h-[14px] px-0.5 flex items-center justify-center rounded-full bg-indigo-600 text-[9px] font-semibold text-white leading-none">
                {unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-1.5 w-80 sm:w-96 surface-elevated overflow-hidden z-40">
              <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Operational Alerts ({unreadCount})
                </span>
                <button
                  type="button"
                  onClick={() => dispatch(markAllNotificationsRead())}
                  className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      dispatch(markNotificationRead(n.id));
                      setNotifOpen(false);
                      if (n.route) navigate(n.route);
                    }}
                    className={cn(
                      'w-full text-left px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer',
                      !n.read && 'bg-indigo-50/40 dark:bg-indigo-950/20'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {n.title}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0">{n.timestamp}</span>
                    </div>
                    <p className="text-[11.5px] text-slate-500 dark:text-slate-400">{n.detail}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={() => dispatch(toggleTheme())}
          className="p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* User Profile & Role Switcher */}
        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((v) => !v)}
            className="flex items-center gap-2 pl-2 pr-1.5 py-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-md bg-slate-900 dark:bg-indigo-600 text-white flex items-center justify-center text-[11px] font-semibold">
              {currentUser.initials}
            </div>
            <span className="hidden xl:inline text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
              {currentUser.role}
            </span>
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-1.5 w-60 surface-elevated py-1.5 z-40">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {currentUser.name}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {currentUser.email}
                </div>
              </div>
              <div className="px-3 py-1.5 text-[11px] font-medium text-slate-400 flex items-center gap-1.5">
                <Shield className="w-3 h-3" /> Preview Role (RBAC)
              </div>
              {ROLES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    dispatch(switchRole(r));
                    setProfileOpen(false);
                    toast.success(`Switched RBAC role to ${r}`, {
                      description: 'Navigation menus updated dynamically from permissions.',
                    });
                  }}
                  className="w-full flex items-center justify-between px-3 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <span>{r}</span>
                  {currentUser.role === r && <Check className="w-3.5 h-3.5 text-indigo-500" />}
                </button>
              ))}
              <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/settings/general');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Workspace Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
