import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = "https://sixcwjeuagitqlrvmkwz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jE1u33zPlyFmJrCiTtkxHg_VgSuRY0J";
const GET = async (context) => {
  const fullPath = context.params.path;
  if (!fullPath) {
    return new Response("Not found", { status: 404 });
  }
  const segments = fullPath.split("/");
  const bucket = segments[0];
  const filePath = segments.slice(1).join("/");
  if (!bucket || !filePath) {
    return new Response("Not found", { status: 404 });
  }
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
  });
  const { data, error } = await supabase.storage.from(bucket).download(filePath);
  if (error || !data) {
    return new Response(error?.message || "Not found", { status: 404 });
  }
  const ext = filePath.split(".").pop()?.toLowerCase();
  const mime = {
    webp: "image/webp",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    gif: "image/gif",
    svg: "image/svg+xml"
  };
  return new Response(data, {
    headers: {
      "content-type": mime[ext ?? ""] || "application/octet-stream",
      "cache-control": "public, max-age=31536000, immutable"
    }
  });
};

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  GET
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
