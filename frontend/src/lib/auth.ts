import api from './api';
import { RegisterData, LoginData, AuthResponse, ApiResponse } from '../types/auth';
import Cookies from 'js-cookie';

export const authService = {
  // Register a new user
  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
    
    // Store tokens in cookies
    const { accessToken, refreshToken } = response.data.data.tokens;
    Cookies.set('accessToken', accessToken, { expires: 7 }); // 7 days
    Cookies.set('refreshToken', refreshToken, { expires: 30 }); // 30 days
    
    return response.data.data;
  },

  // Login user
  async login(data: LoginData): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
    
    // Store tokens in cookies
    const { accessToken, refreshToken } = response.data.data.tokens;
    Cookies.set('accessToken', accessToken, { expires: 7 }); // 7 days
    Cookies.set('refreshToken', refreshToken, { expires: 30 }); // 30 days
    
    return response.data.data;
  },

  // Logout user
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Even if server logout fails, clear local tokens
      console.error('Logout error:', error);
    } finally {
      Cookies.remove('accessToken');
      Cookies.remove('refreshToken');
    }
  },

  // Get user profile
  async getProfile() {
    const response = await api.get<ApiResponse<{ user: any }>>('/auth/profile');
    return response.data.data.user;
  },

  // Update user profile
  async updateProfile(data: Partial<RegisterData>) {
    const response = await api.put<ApiResponse<{ user: any }>>('/auth/profile', data);
    return response.data.data.user;
  },

  // Change password
  async changePassword(currentPassword: string, newPassword: string) {
    const response = await api.put('/auth/change-password', {
      currentPassword,
      newPassword,
      confirmPassword: newPassword,
    });
    return response.data;
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    const token = Cookies.get('accessToken');
    return !!token;
  },

  // Get access token
  getAccessToken(): string | undefined {
    return Cookies.get('accessToken');
  },
};
