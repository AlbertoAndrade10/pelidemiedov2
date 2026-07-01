import type { Post, PostFormData } from './types';

const SUPABASE_URL = import.meta.env.PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
const API_URL = `${SUPABASE_URL}/rest/v1`;

function headers(token: string) {
  return {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation',
  };
}

export async function getPosts(token: string): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts?select=*&order=created_at.desc`, {
    headers: headers(token),
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getPost(token: string, id: number): Promise<Post | null> {
  const res = await fetch(`${API_URL}/posts?id=eq.${id}&select=*`, {
    headers: headers(token),
  });
  if (!res.ok) throw new Error(await res.text());
  const posts: Post[] = await res.json();
  return posts[0] ?? null;
}

export async function createPost(token: string, form: PostFormData): Promise<Post> {
  const res = await fetch(`${API_URL}/posts`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify(form),
  });
  if (!res.ok) throw new Error(await res.text());
  const posts: Post[] = await res.json();
  return posts[0];
}

export async function updatePost(token: string, id: number, form: Partial<PostFormData>): Promise<Post> {
  const res = await fetch(`${API_URL}/posts?id=eq.${id}`, {
    method: 'PATCH',
    headers: headers(token),
    body: JSON.stringify({ ...form, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(await res.text());
  const posts: Post[] = await res.json();
  return posts[0];
}

export async function deletePost(token: string, id: number): Promise<void> {
  const res = await fetch(`${API_URL}/posts?id=eq.${id}`, {
    method: 'DELETE',
    headers: {
      'apikey': SUPABASE_ANON_KEY,
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error(await res.text());
}
