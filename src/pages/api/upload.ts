import type { APIRoute } from 'astro';
import { getSecret } from 'astro:env/server';
import { createClient } from '@supabase/supabase-js';
import { AUTH_COOKIE_NAME } from '../../modules/auth/constants';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
const BUCKET = 'post-images';

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

export const POST: APIRoute = async (context) => {
  const token = context.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return json({ error: 'No autorizado' }, 401);

  const auth = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const { data: userData } = await auth.auth.getUser(token);
  if (!userData.user) return json({ error: 'No autorizado' }, 401);

  const serviceKey = getSecret('SUPABASE_SECRET_KEY');
  if (!serviceKey) return json({ error: 'Falta configurar SUPABASE_SECRET_KEY' }, 500);

  try {
    const formData = await context.request.formData();
    const file = formData.get('file') as File;
    if (!file) return json({ error: 'Archivo no enviado' }, 400);

    const ext = file.name.split('.').pop() ?? 'png';
    const path = `${crypto.randomUUID()}.${ext}`;

    const admin = createClient(SUPABASE_URL, serviceKey);
    const { error } = await admin.storage.from(BUCKET).upload(path, file);
    if (error) return json({ error: error.message }, 500);

    const { data: urlData } = admin.storage.from(BUCKET).getPublicUrl(path);
    return json({ url: urlData.publicUrl });
  } catch (e) {
    return json({ error: (e as Error).message }, 500);
  }
};
