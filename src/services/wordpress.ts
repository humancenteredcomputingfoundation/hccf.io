import type { WordPressPost } from '../types/blog';

// Both Vite and Vercel proxy this same-origin URL to the WordPress REST API.
const API_PATH = '/api/wordpress/posts';
const PAGE_SIZE = 100;
let pending: Promise<WordPressPost[]> | undefined;

function isRenderedHtml(value: unknown): value is { rendered: string } {
  return typeof value === 'object' && value !== null && 'rendered' in value && typeof value.rendered === 'string';
}
function isWordPressPost(value: unknown): value is WordPressPost {
  if (typeof value !== 'object' || value === null) return false;
  const post = value as Record<string, unknown>;
  return typeof post.id === 'number' && typeof post.slug === 'string' &&
    typeof post.date === 'string' && isRenderedHtml(post.title) &&
    isRenderedHtml(post.excerpt) && isRenderedHtml(post.content);
}
async function fetchPage(page: number, signal: AbortSignal): Promise<{posts: WordPressPost[]; pages: number; rawCount: number}> {
  const url = new URL(API_PATH, window.location.origin);
  url.searchParams.set('_embed', '1');
  url.searchParams.set('per_page', String(PAGE_SIZE));
  url.searchParams.set('page', String(page));
  const response = await fetch(url, {signal, mode: 'same-origin', headers: {Accept: 'application/json'}});
  if (!response.ok) throw new Error(`WordPress HTTP ${response.status}`);
  const data: unknown = await response.json();
  if (!Array.isArray(data)) throw new Error('Unexpected WordPress response');
  return {posts: data.filter(isWordPressPost), pages: Number(response.headers.get('X-WP-TotalPages')) || 0, rawCount: data.length};
}
async function requestPosts(): Promise<WordPressPost[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30000);
  const posts: WordPressPost[] = [];
  try {
    for (let page = 1; ; page++) {
      const result = await fetchPage(page, controller.signal);
      posts.push(...result.posts);
      if (result.pages ? page >= result.pages : result.rawCount < PAGE_SIZE) break;
    }
  } catch (error) {
    console.warn('WordPress feed unavailable or incomplete; using available posts and saved previews.', error);
  } finally { clearTimeout(timer); }
  return [...new Map(posts.map(post => [post.id, post])).values()];
}
/** Share concurrent requests, but do not cache completed responses indefinitely. */
export function fetchPosts(): Promise<WordPressPost[]> {
  if (!pending) pending = requestPosts().finally(() => { pending = undefined; });
  return pending;
}
