import { create } from 'zustand';
import { User, UserRole } from '../types';
import { demoLogin, setAuthToken } from '../services/api';

interface AuthState {
  user: User | null;
  role: UserRole;
  token: string | null;
  isAuthenticated: boolean;
  loginAs: (role: UserRole, customUser?: Partial<User>) => void;
  loginWithBackend: (role: UserRole) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const mockUsers: Record<UserRole, User> = {
  passenger: {
    id: 'usr_pass_01',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    role: 'passenger',
    rating: 4.9,
    totalRides: 42,
    verified: true,
  },
  driver: {
    id: 'usr_drv_01',
    name: 'Vikram Singh',
    email: 'vikram.rides@example.com',
    phone: '+91 98111 22334',
    role: 'driver',
    rating: 4.85,
    totalRides: 630,
    verified: true,
  },
  admin: {
    id: 'usr_adm_01',
    name: 'GOHOP Ops Admin',
    email: 'operations@gohop.com',
    phone: '+91 90000 00001',
    role: 'admin',
    verified: true,
  },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  role: 'passenger',
  token: null,
  isAuthenticated: false,
  loginAs: (role: UserRole, customUser?: Partial<User>) => {
    set({
      role,
      user: { ...mockUsers[role], ...customUser },
      isAuthenticated: true,
    });
  },
  loginWithBackend: async (role: UserRole) => {
    try {
      const res: any = await demoLogin(role);
      if (res?.access_token) {
        setAuthToken(res.access_token);
        set({
          role,
          token: res.access_token,
          user: {
            ...mockUsers[role],
            id: res.user?.id || mockUsers[role].id,
            phone: res.user?.phone || mockUsers[role].phone,
          },
          isAuthenticated: true,
        });
        return;
      }
    } catch {
      // Fallback to local mock profile when backend is offline
    }
    set({
      role,
      user: mockUsers[role],
      isAuthenticated: true,
    });
  },
  logout: () => {
    setAuthToken(null);
    set({
      user: null,
      token: null,
      role: 'passenger',
      isAuthenticated: false,
    });
  },
  updateUser: (data) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    }));
  },
}));
