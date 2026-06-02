// ========================================
// AGREON — Auth Store (Zustand)
// ========================================
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, SignupData } from '@/types';

// We import api dynamically inside functions to avoid circular dependencies
// if api.ts imports useAuthStore.

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          const { api } = await import('@/services/api');
          const response = await api.post<{ user: User; tokens: { accessToken: string; refreshToken: string } }>('/auth/login', {
            email,
            password,
          });

          set({
            user: response.user,
            accessToken: response.tokens.accessToken,
            refreshToken: response.tokens.refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });
          return true;
        } catch (error) {
          console.error('Login failed:', error);
          set({ isLoading: false });
          return false;
        }
      },

      signup: async (data: SignupData) => {
        set({ isLoading: true });
        try {
          const { api } = await import('@/services/api');
          
          // Map frontend 'admin' to backend 'ADMIN', 'farmer' to 'FARMER'
          const roleMap: Record<string, string> = {
            admin: 'ADMIN',
            farmer: 'FARMER'
          };

          const response = await api.post<{ user: User; tokens: { accessToken: string; refreshToken: string } }>('/auth/register', {
            name: data.name,
            email: data.email,
            password: data.password,
            role: roleMap[data.role] || 'FARMER',
          });

          // Optional: Create a farm automatically if farmName is provided
          if (data.farmName) {
            try {
              // Set tokens temporarily to allow farm creation
              useAuthStore.setState({ accessToken: response.tokens.accessToken });
              await api.post('/farms', { name: data.farmName });
            } catch (err) {
              console.error('Failed to create initial farm:', err);
            }
          }

          set({
            user: response.user,
            accessToken: response.tokens.accessToken,
            refreshToken: response.tokens.refreshToken,
            isAuthenticated: true,
            isLoading: false,
          });
          return true;
        } catch (error) {
          console.error('Signup failed:', error);
          set({ isLoading: false });
          return false;
        }
      },

      logout: () => {
        // We could call the logout API here if we want to invalidate the refresh token on the server
        const { refreshToken } = get();
        if (refreshToken) {
          import('@/services/api').then(({ api }) => {
            api.post('/auth/logout', { refreshToken }).catch(() => {});
          });
        }
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
      },
    }),
    {
      name: 'agreon-auth',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);
