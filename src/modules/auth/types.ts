export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  error?: string;
  accessToken?: string;
}

export interface AdminUser {
  id: string;
  email: string;
}
