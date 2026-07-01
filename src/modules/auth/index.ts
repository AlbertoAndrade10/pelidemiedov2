export { signIn, signOut, getSession, getCurrentUser, onAuthStateChange } from './auth-service';
export { createBrowserClient } from './supabase';
export { isProtectedRoute, getAuthenticatedSession, redirectToLogin } from './guard';
export { LOGIN_ROUTE, ADMIN_POST_ROUTE, PROTECTED_ROUTES } from './constants';
export type { LoginCredentials, AuthResponse, AdminUser } from './types';
