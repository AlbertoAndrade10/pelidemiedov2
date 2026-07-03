const SUPABASE_URL = "https://sixcwjeuagitqlrvmkwz.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_jE1u33zPlyFmJrCiTtkxHg_VgSuRY0J";
const API_URL = `${SUPABASE_URL}/rest/v1`;
function headers(token) {
  return {
    "apikey": SUPABASE_ANON_KEY,
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json",
    "Prefer": "return=representation"
  };
}
async function getPosts(token) {
  const res = await fetch(`${API_URL}/posts?select=*&order=created_at.desc`, {
    headers: headers(token)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
async function getPost(token, id) {
  const res = await fetch(`${API_URL}/posts?id=eq.${id}&select=*`, {
    headers: headers(token)
  });
  if (!res.ok) throw new Error(await res.text());
  const posts = await res.json();
  return posts[0] ?? null;
}
async function createPost(token, form) {
  const res = await fetch(`${API_URL}/posts`, {
    method: "POST",
    headers: headers(token),
    body: JSON.stringify(form)
  });
  if (!res.ok) throw new Error(await res.text());
  const posts = await res.json();
  return posts[0];
}
async function updatePost(token, id, form) {
  const res = await fetch(`${API_URL}/posts?id=eq.${id}`, {
    method: "PATCH",
    headers: headers(token),
    body: JSON.stringify({ ...form, updated_at: (/* @__PURE__ */ new Date()).toISOString() })
  });
  if (!res.ok) throw new Error(await res.text());
  const posts = await res.json();
  return posts[0];
}
async function deletePost(token, id) {
  const res = await fetch(`${API_URL}/posts?id=eq.${id}`, {
    method: "DELETE",
    headers: {
      "apikey": SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${token}`
    }
  });
  if (!res.ok) throw new Error(await res.text());
}

export { getPosts as a, createPost as c, deletePost as d, getPost as g, updatePost as u };
