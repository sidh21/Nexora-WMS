import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { ROLE_PERMISSIONS } from '@/src/config/navigation';
import type { UserProfile, AppNotification } from '@/src/types/wms';
import { INITIAL_NOTIFICATIONS } from '@/src/data/mockData';

export type ThemeMode = 'light' | 'dark';

interface AppState {
  theme: ThemeMode;
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  selectedOrgId: number;
  selectedWarehouseId: number | 'all';
  selectedClientId: number | 'all';
  dateRange: 'today' | '7d' | '30d' | '90d';
  currentUser: UserProfile;
  notifications: AppNotification[];
  globalSearchOpen: boolean;
}

const getInitialTheme = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('nexora-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return 'light';
};

const initialState: AppState = {
  theme: getInitialTheme(),
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  selectedOrgId: 1,
  selectedWarehouseId: 1,
  selectedClientId: 'all',
  dateRange: '7d',
  currentUser: {
    userId: 1,
    name: 'Siddhesh Vetal',
    email: 'siddhesh@nexorawms.com',
    role: 'Super Admin',
    initials: 'SV',
    permissions: ROLE_PERMISSIONS['Super Admin'],
  },
  notifications: INITIAL_NOTIFICATIONS,
  globalSearchOpen: false,
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('nexora-theme', state.theme);
      }
    },
    setTheme(state, action: PayloadAction<ThemeMode>) {
      state.theme = action.payload;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('nexora-theme', action.payload);
      }
    },
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setMobileSidebarOpen(state, action: PayloadAction<boolean>) {
      state.mobileSidebarOpen = action.payload;
    },
    setSelectedOrgId(state, action: PayloadAction<number>) {
      state.selectedOrgId = action.payload;
    },
    setSelectedWarehouseId(state, action: PayloadAction<number | 'all'>) {
      state.selectedWarehouseId = action.payload;
    },
    setSelectedClientId(state, action: PayloadAction<number | 'all'>) {
      state.selectedClientId = action.payload;
    },
    setDateRange(state, action: PayloadAction<'today' | '7d' | '30d' | '90d'>) {
      state.dateRange = action.payload;
    },
    switchRole(state, action: PayloadAction<UserProfile['role']>) {
      state.currentUser.role = action.payload;
      state.currentUser.permissions = ROLE_PERMISSIONS[action.payload] ?? ['dashboard.view'];
    },
    markNotificationRead(state, action: PayloadAction<string>) {
      const n = state.notifications.find((x) => x.id === action.payload);
      if (n) n.read = true;
    },
    markAllNotificationsRead(state) {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    },
    setGlobalSearchOpen(state, action: PayloadAction<boolean>) {
      state.globalSearchOpen = action.payload;
    },
  },
});

export const {
  toggleTheme,
  setTheme,
  toggleSidebar,
  setMobileSidebarOpen,
  setSelectedOrgId,
  setSelectedWarehouseId,
  setSelectedClientId,
  setDateRange,
  switchRole,
  markNotificationRead,
  markAllNotificationsRead,
  setGlobalSearchOpen,
} = appSlice.actions;

export default appSlice.reducer;
