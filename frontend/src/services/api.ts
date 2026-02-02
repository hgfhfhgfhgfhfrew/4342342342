import axios from 'axios';
import type { AuthResponse, Domain, Attack, DashboardStats, TrafficData, AttackByType, TopIpSource, Notification, Settings } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const { data } = await axios.post(`${API_URL}/api/auth/refresh`, {
          refreshToken
        });

        localStorage.setItem('accessToken', data.accessToken);
        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data: { email: string; password: string; firstName: string; lastName: string }) =>
    api.post<AuthResponse>('/auth/register', data),
  
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data),
  
  logout: () => api.post('/auth/logout')
};

export const domainAPI = {
  getAll: () => api.get<Domain[]>('/domains'),
  create: (data: { domain: string; ipAddress: string }) => api.post<Domain>('/domains', data),
  update: (id: string, data: Partial<Domain>) => api.put<Domain>(`/domains/${id}`, data),
  delete: (id: string) => api.delete(`/domains/${id}`),
  toggleProtection: (id: string) => api.patch<Domain>(`/domains/${id}/toggle`)
};

export const attackAPI = {
  getAll: (params?: { page?: number; limit?: number; type?: string; isBlocked?: boolean }) =>
    api.get<{ attacks: Attack[]; pagination: any }>('/attacks', { params }),
  
  getStats: () => api.get<{ totalAttacks: number; blockedAttacks: number; recentAttacks: Attack[] }>('/attacks/stats'),
  
  blockIp: (id: string) => api.post(`/attacks/${id}/block`)
};

export const statsAPI = {
  getDashboard: () => api.get<DashboardStats>('/stats/dashboard'),
  getTraffic: (period: 'day' | 'week' | 'month') => api.get<TrafficData[]>('/stats/traffic', { params: { period } }),
  getByType: () => api.get<AttackByType[]>('/stats/by-type'),
  getTopIps: () => api.get<TopIpSource[]>('/stats/top-ips')
};

export const notificationAPI = {
  getAll: (params?: { page?: number; limit?: number }) =>
    api.get<{ notifications: Notification[]; pagination: any }>('/notifications', { params }),
  
  markAsRead: (id: string) => api.patch<Notification>(`/notifications/${id}/read`),
  
  delete: (id: string) => api.delete(`/notifications/${id}`)
};

export const settingsAPI = {
  get: () => api.get<Settings>('/settings'),
  update: (data: Partial<Settings>) => api.put<Settings>('/settings', data)
};

export default api;
