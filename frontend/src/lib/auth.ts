import { User, LoginCredentials, RegisterData } from '@/types';
import api from './api';
import { mockAuthService } from './mockAuth';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    try {
      const response = await api.post('/auth/login', credentials);
      const { user, token } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { user, token };
    } catch (error: any) {
      // If API is not available, use mock authentication
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.log('API not available, using mock authentication');
        const result = await mockAuthService.login(credentials);
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        return result;
      }
      throw error;
    }
  },

  async register(data: RegisterData): Promise<{ user: User; token: string }> {
    try {
      const response = await api.post('/auth/register', data);
      const { user, token } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { user, token };
    } catch (error: any) {
      // If API is not available, use mock authentication
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.log('API not available, using mock authentication');
        const result = await mockAuthService.register(data);
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        return result;
      }
      throw error;
    }
  },

  async adminLogin(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    try {
      const response = await api.post('/auth/admin/login', credentials);
      const { user, token } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { user, token };
    } catch (error: any) {
      // If API is not available, use mock authentication
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.log('API not available, using mock authentication');
        const result = await mockAuthService.adminLogin(credentials);
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        return result;
      }
      throw error;
    }
  },

  async vendorLogin(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    try {
      const response = await api.post('/auth/vendor/login', credentials);
      const { user, token } = response.data;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { user, token };
    } catch (error: any) {
      // If API is not available, use mock authentication
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.log('API not available, using mock authentication');
        const result = await mockAuthService.vendorLogin(credentials);
        localStorage.setItem('token', result.token);
        localStorage.setItem('user', JSON.stringify(result.user));
        return result;
      }
      throw error;
    }
  },

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken(): string | null {
    return localStorage.getItem('token');
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
};