export interface User {
  id: number;
  fullName: string;
  employeeId: string;
  email: string;
  phoneNumber: string;
  password: string;
  role: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginRequest {
  employeeId: string;
  password: string;
}

export interface SignUpRequest {
  fullName: string;
  employeeId: string;
  email: string;
  phoneNumber: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, 'password'>;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
