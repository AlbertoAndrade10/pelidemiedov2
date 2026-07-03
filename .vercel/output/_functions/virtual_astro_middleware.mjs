import 'es-module-lexer';
import { d as defineMiddleware, s as sequence } from './chunks/params-and-props_fOCiUHPB.mjs';
import 'piccolore';
import 'clsx';
import { createClient } from '@supabase/supabase-js';
import { P as PROTECTED_ROUTES, L as LOGIN_ROUTE } from './chunks/constants_BklV5N-z.mjs';

const SUPABASE_URL = "https://sixcwjeuagitqlrvmkwz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jE1u33zPlyFmJrCiTtkxHg_VgSuRY0J";
const onRequest$1 = defineMiddleware(async (context, next) => {
  const pathname = context.url.pathname;
  const isProtected = PROTECTED_ROUTES.some(
    (route) => pathname.startsWith(route)
  );
  if (!isProtected) {
    return next();
  }
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  });
  const token = context.cookies.get("sb-admin-token")?.value;
  if (!token) {
    return context.redirect(LOGIN_ROUTE);
  }
  const { data } = await supabase.auth.getUser(token);
  if (!data.user) {
    context.cookies.delete("sb-admin-token", { path: "/" });
    return context.redirect(LOGIN_ROUTE);
  }
  return next();
});

const onRequest = sequence(
	
	onRequest$1
	
);

export { onRequest };
