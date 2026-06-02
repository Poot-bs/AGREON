// ========================================
// AGREON — Real API Client
// ========================================
import { useAuthStore } from '@/store/authStore';

const BASE_URL = '/api/v1';

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T;
  message: string;
}

export class ApiError extends Error {
  status: number;
  data?: any;

  constructor(status: number, message: string, data?: any) {
    super(message);
    this.status = status;
    this.data = data;
    this.name = 'ApiError';
  }
}

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const { accessToken, logout } = useAuthStore.getState();

  const headers = new Headers(options.headers || {});
  
  // Only set application/json if we are not sending FormData
  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (response.status === 401 && accessToken) {
      // Need to implement refresh token logic later, but for now just logout
      logout();
      throw new ApiError(401, 'Session expired');
    }

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new ApiError(
        response.status,
        data.message || 'API request failed',
        data
      );
    }

    // The backend wraps everything in { success: true, data: T, message: string }
    return data.data as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(500, error instanceof Error ? error.message : 'Network error');
  }
}

export const api = {
  get: <T>(endpoint: string) => request<T>(endpoint, { method: 'GET' }),
  post: <T>(endpoint: string, body?: any) => request<T>(endpoint, { 
    method: 'POST', 
    body: body instanceof FormData ? body : JSON.stringify(body) 
  }),
  patch: <T>(endpoint: string, body?: any) => request<T>(endpoint, { 
    method: 'PATCH', 
    body: body instanceof FormData ? body : JSON.stringify(body) 
  }),
  delete: <T>(endpoint: string) => request<T>(endpoint, { method: 'DELETE' }),
};
