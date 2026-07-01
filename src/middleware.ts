import { defineMiddleware } from 'astro/middleware';
import { createClient } from '@supabase/supabase-js';
import { LOGIN_ROUTE, PROTECTED_ROUTES } from './modules/auth';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const onRequest = defineMiddleware(async (context, next) => {
  const pathname = context.url.pathname;

  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  if (!isProtected) {
    return next();
  }

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  const token = context.cookies.get('sb-admin-token')?.value;

  if (!token) {
    return context.redirect(LOGIN_ROUTE);
  }

  const { data } = await supabase.auth.getUser(token);

  if (!data.user) {
    context.cookies.delete('sb-admin-token', { path: '/' });
    return context.redirect(LOGIN_ROUTE);
  }

  return next();
});
