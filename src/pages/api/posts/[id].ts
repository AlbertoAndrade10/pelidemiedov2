import type { APIRoute } from 'astro';
import { createClient } from '@supabase/supabase-js';
import { updatePost, deletePost } from '../../../modules/posts';
import { AUTH_COOKIE_NAME } from '../../../modules/auth/constants';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function validateToken(token: string) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return supabase.auth.getUser(token);
}

export const PUT: APIRoute = async (context) => {
  const token = context.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return json({ error: 'No autorizado' }, 401);

  const { data, error } = await validateToken(token);
  if (error || !data.user) return json({ error: 'No autorizado' }, 401);

  const id = Number(context.params.id);
  if (isNaN(id)) return json({ error: 'ID inválido' }, 400);

  try {
    const body = await context.request.json();
    const post = await updatePost(token, id, body);
    return json(post);
  } catch (e) {
    return json({ error: (e as Error).message }, 500);
  }
};

export const DELETE: APIRoute = async (context) => {
  const token = context.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return json({ error: 'No autorizado' }, 401);

  const { data, error } = await validateToken(token);
  if (error || !data.user) return json({ error: 'No autorizado' }, 401);

  const id = Number(context.params.id);
  if (isNaN(id)) return json({ error: 'ID inválido' }, 400);

  try {
    await deletePost(token, id);
    return json({ success: true });
  } catch (e) {
    return json({ error: (e as Error).message }, 500);
  }
};
