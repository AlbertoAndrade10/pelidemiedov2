import { createClient } from '@supabase/supabase-js';
import { d as deletePost, u as updatePost } from './post-service_bgH89ZUS.mjs';
import { A as AUTH_COOKIE_NAME } from './constants_BklV5N-z.mjs';

const SUPABASE_URL = "https://sixcwjeuagitqlrvmkwz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jE1u33zPlyFmJrCiTtkxHg_VgSuRY0J";
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" }
  });
}
function validateToken(token) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  return supabase.auth.getUser(token);
}
const PUT = async (context) => {
  const token = context.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return json({ error: "No autorizado" }, 401);
  const { data, error } = await validateToken(token);
  if (error || !data.user) return json({ error: "No autorizado" }, 401);
  const id = Number(context.params.id);
  if (isNaN(id)) return json({ error: "ID inválido" }, 400);
  try {
    const body = await context.request.json();
    const post = await updatePost(token, id, body);
    return json(post);
  } catch (e) {
    return json({ error: e.message }, 500);
  }
};
const DELETE = async (context) => {
  const token = context.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return json({ error: "No autorizado" }, 401);
  const { data, error } = await validateToken(token);
  if (error || !data.user) return json({ error: "No autorizado" }, 401);
  const id = Number(context.params.id);
  if (isNaN(id)) return json({ error: "ID inválido" }, 400);
  try {
    await deletePost(token, id);
    return json({ success: true });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  DELETE,
  PUT
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
