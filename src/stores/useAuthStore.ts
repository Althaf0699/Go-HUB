import { create } from 'zustand';
import { User, UserRole } from '../types';

interface AuthState {
  user: User | null;
  role: UserRole;
  isAuthenticated: boolean;
  loginAs: (role: UserRole) => void;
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
  user: mockUsers.passenger,
  role: 'passenger',
  isAuthenticated: true,
  loginAs: (role: UserRole) => {
    set({
      role,
      user: mockUsers[role],
      isAuthenticated: true,
    });
  },
  logout: () => {
    set({
      user: null,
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
