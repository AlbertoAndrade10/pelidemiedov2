import { LOGIN_ROUTE, PROTECTED_ROUTES } from './constants';
import { createBrowserClient } from './supabase';

export function isProtectedRoute(pathname: string): boolean {
  return PROTECTED_ROUTES.some((route) => pathname.startsWith(route));
}

export async function getAuthenticatedSession() {
  const supabase = createBrowserClient();
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export function redirectToLogin() {
  window.location.href = LOGIN_ROUTE;
}
