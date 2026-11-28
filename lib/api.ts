/** API client for the content that is still managed by the Express backend. */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, { next: { revalidate: 60 } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}

export type Blog = {
  _id?: string;
  slug: string;
  title: string;
  excerpt?: string;
  content?: string;
  coverImage?: string;
  author?: string;
  tags?: string[];
  published?: boolean;
  publishedAt?: string;
};

export async function getBlogs(): Promise<Blog[]> {
  return safeFetch<Blog[]>("/blogs?published=true", []);
}

export async function getBlog(slug: string): Promise<Blog | null> {
  return safeFetch<Blog | null>(`/blogs/${slug}`, null);
}

export async function submitEnquiry(payload: {
  name: string;
  phone: string;
  project?: string;
  message?: string;
}) {
  const res = await fetch(`${API_BASE}/enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("Failed to submit enquiry");
  return res.json();
}
