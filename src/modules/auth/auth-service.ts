import type { LoginCredentials, AuthResponse } from './types';
import { createBrowserClient } from './supabase';

export async function signIn(credentials: LoginCredentials): Promise<AuthResponse> {
  const supabase = createBrowserClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });

  return {
    success: !error,
    error: error?.message,
    accessToken: data?.session?.access_token,
  };
}

export async function signOut(): Promise<void> {
  const supabase = createBrowserClient();
  await supabase.auth.signOut();
}

export async function getSession() {
  const supabase = createBrowserClient();
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export async function getCurrentUser() {
  const supabase = createBrowserClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

export function onAuthStateChange(callback: (session: any) => void) {
  const supabase = createBrowserClient();
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
}
