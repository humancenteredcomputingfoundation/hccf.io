/** Public WordPress REST API response fields used by the frontend. */
export interface RenderedHtml { rendered: string }
export interface WordPressPost {
  id: number;
  slug: string;
  date: string;
  title: RenderedHtml;
  excerpt: RenderedHtml;
  content: RenderedHtml;
  author?: number;
  _embedded?: { author?: Array<{ name?: string }> };
}
export interface SavedPreview {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  author?: string;
}
export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  path: string;
  content: string;
  excerpt: string;
  author: string;
  date: string;
  sortDate: string;
  readTime: number;
  offline: boolean;
}
export interface SeriesEntry { key: string; title: string; path: string; part: number }
