import { api } from './api';

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  nombres?: string;
  apellidos?: string;
  dni?: string;
  telefono?: string;
  cargo?: string;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: {
      id: string;
      username: string;
      email: string;
      nombres?: string | null;
      apellidos?: string | null;
      roles?: string[];
      permissions?: string[];
    };
    token: string;
    refreshToken?: string;
  };
  message?: string;
}

export interface ForgotPasswordData {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/api/auth/login', credentials);
    return response.data;
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/api/auth/register', data);
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      await api.post('/api/auth/logout');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  }

  async getCurrentUser(): Promise<AuthResponse['data']['user']> {
    const response = await api.get<{ success: boolean; data: AuthResponse['data']['user'] }>('/api/auth/me');
    return response.data.data;
  }

  async forgotPassword(data: ForgotPasswordData): Promise<{ success: boolean; message: string }> {
    const response = await api.post<{ success: boolean; message: string }>('/api/auth/forgot-password', data);
    return response.data;
  }

  async resetPassword(data: ResetPasswordData): Promise<{ success: boolean; message: string }> {
    const response = await api.post<{ success: boolean; message: string }>('/api/auth/reset-password', data);
    return response.data;
  }

  async refreshToken(): Promise<{ token: string }> {
    const response = await api.post<{ success: boolean; data: { token: string } }>('/api/auth/refresh');
    return response.data.data;
  }
}

export const authService = new AuthService();


