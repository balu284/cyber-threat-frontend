// 🔐 Roles (USED by Admin module)
export enum UserRole {
  ROLE_USER = 'ROLE_USER',
  ROLE_ADMIN = 'ROLE_ADMIN'
}

// 🆕 Register payload
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

// 🔑 Login payload
export interface LoginRequest {
  username: string;
  password: string;
}

// 🔑 Auth response (login + register)
export interface LoginResponse {
  token: string;
  refreshToken?: string;
  type?: string;
  id: number;
  username: string;
  email: string;
  role: string;
}

// 🔄 Refresh token response
export interface RefreshTokenResponse {
  token: string;
  refreshToken?: string;
}

// 👤 Full user model (Admin / Dashboard)
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;  // Keep as string for localStorage compatibility
  createdAt: string;
  lastLogin: string;
  enabled: boolean;
}