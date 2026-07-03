import { createClient } from '@supabase/supabase-js';
import { A as AUTH_COOKIE_NAME } from './constants_BklV5N-z.mjs';

const SUPABASE_URL = "https://sixcwjeuagitqlrvmkwz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jE1u33zPlyFmJrCiTtkxHg_VgSuRY0J";
const SUPABASE_SERVICE_KEY = "sb_secret_nftoO5VKvoZMcbo7sT9auQ_87bdXx-e";
const BUCKET = "post-images";
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" }
  });
}
const POST = async (context) => {
  const token = context.cookies.get(AUTH_COOKIE_NAME)?.value;
  if (!token) return json({ error: "No autorizado" }, 401);
  const auth = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  const { data: userData } = await auth.auth.getUser(token);
  if (!userData.user) return json({ error: "No autorizado" }, 401);
  try {
    const formData = await context.request.formData();
    const file = formData.get("file");
    if (!file) return json({ error: "Archivo no enviado" }, 400);
    const ext = file.name.split(".").pop() ?? "png";
    const path = `${crypto.randomUUID()}.${ext}`;
    const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);
    const { error } = await admin.storage.from(BUCKET).upload(path, file);
    if (error) return json({ error: error.message }, 500);
    const { data: urlData } = admin.storage.from(BUCKET).getPublicUrl(path);
    return json({ url: urlData.publicUrl });
  } catch (e) {
    return json({ error: e.message }, 500);
  }
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
