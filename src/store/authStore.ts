// ========================================
// AGREON — Auth Store (Zustand)
// ========================================
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, SignupData } from '@/types';
import { mockUsers } from '@/services/mock/mockAuth';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, _password: string) => {
        set({ isLoading: true });
        // Simulate API delay
        await new Promise((r) => setTimeout(r, 1200));

        const user = mockUsers.find((u) => u.email === email);
        if (user) {
          set({ user, isAuthenticated: true, isLoading: false });
          return true;
        }
        set({ isLoading: false });
        return false;
      },

      signup: async (data: SignupData) => {
        set({ isLoading: true });
        await new Promise((r) => setTimeout(r, 1500));

        const newUser: User = {
          id: crypto.randomUUID(),
          name: data.name,
          email: data.email,
          role: data.role,
          farmName: data.farmName,
          joinedAt: new Date().toISOString(),
        };
        set({ user: newUser, isAuthenticated: true, isLoading: false });
        return true;
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'agreon-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
