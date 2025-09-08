import { axiosInstance } from './api';

interface AuthResponse {
  token: string;
  user: {
    id: number;
    fullName: string;
    email: string;
    employeeId: string;
    phoneNumber: string;
  };
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await axiosInstance.post('/auth/login', { email, password });
    return response.data;
  },

  async signup(
    fullName: string,
    employeeId: string,
    email: string,
    phoneNumber: string,
    password: string
  ): Promise<AuthResponse> {
    const response = await axiosInstance.post('/auth/signup', {
      fullName,
      employeeId,
      email,
      phoneNumber,
      password,
    });
    return response.data;
  },

  async logout(): Promise<void> {
    await axiosInstance.post('/auth/logout');
    localStorage.removeItem('token');
  },

  getToken(): string | null {
    return localStorage.getItem('token');
  },

  setToken(token: string): void {
    localStorage.setItem('token', token);
  },
};
