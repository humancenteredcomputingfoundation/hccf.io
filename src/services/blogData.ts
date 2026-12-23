import { fetchPosts } from "./wordpress";
import type {
  BlogPost,
  SavedPreview,
  SeriesEntry,
  WordPressPost,
  RenderedHtml,
} from "../types/blog";

export const seriesTitle = "Towards a More Human-Centered Future";
export const series: SeriesEntry[] = [
  [
    "towards-a-more-human-centered-future",
    "Towards a More Human-Centered Future",
    "/2026/07/06/towards-a-more-human-centered-future/",
  ],
  [
    "protocols-become-principles-assertions-become-assumptions",
    "Protocols Become Principles, Assertions Become Assumptions",
    "/2026/07/06/2-protocols-become-principles-assertions-become-assumptions/",
  ],
  [
    "the-peculiarities-of-human-interfaces",
    "The Peculiarities of Human Interfaces",
    "/2026/07/06/3-the-peculiarities-of-human-interfaces/",
  ],
  [
    "the-weight-of-assumptions",
    "The Weight of Assumptions",
    "/2026/07/06/4-the-weight-of-assumptions/",
  ],
  [
    "diverting-the-momentum",
    "Diverting the Momentum",
    "/2026/09/30/diverting-the-momentum/",
  ],
].map(([key, title, path], i) => ({ key, title, path, part: i + 1 }));

const fallback: SavedPreview[] = [
  {
    id: 1,
    slug: `4-the-weight-of-assumptions`,
    title: `The Weight of Assumptions`,
    author: `Riley O'Donnell`,
    date: `2026-07-06T00:00:00`,
    excerpt: `Since the assertions of any given protocol are declarations emanating from some kind of entity, the nature of such entities...`,
    content: `<p>Since the assertions of any given protocol are declarations emanating from some kind of entity, the nature of such entities determines how those assertions function in real-world systems.</p><p>When assumptions are built into core abstractions, they carry significant weight across all dependent layers.</p>`,
  },
  {
    id: 2,
    slug: `3-the-peculiarities-of-human-interfaces`,
    title: `The Peculiarities of Human Interfaces`,
    author: `Riley O'Donnell`,
    date: `2026-07-06T00:00:00`,
    excerpt: `Aside from purely functional protocols that operate at a particular layer in the stack and are primarily used by the...`,
    content: `<p>Aside from purely functional protocols that operate at a particular layer in the stack, human interfaces require specialized design principles prioritizing clarity and user autonomy.</p>`,
  },
  {
    id: 3,
    slug: `2-protocols-become-principles-assertions-become-assumptions`,
    title: `Protocols Become Principles, Assertions Become Assumptions`,
    author: `Riley O'Donnell`,
    date: `2026-07-06T00:00:00`,
    excerpt: `Technology is often described in terms of layers, from hardware up to software, in whole comprising a stack of abstractions...`,
    content: `<p>Technology is often described in terms of layers, from hardware up to software. Over time, rigid protocols evolve into foundational principles.</p>`,
  },
  {
    id: 4,
    slug: `towards-a-more-human-centered-future`,
    title: `Towards a More Human-Centered Future`,
    author: `Riley O'Donnell`,
    date: `2026-07-06T00:00:00`,
    excerpt: `The Current State of the Consumer Software Industry Most consumer software products today take advantage of the humans that use...`,
    content: `<p>Most consumer software products today take advantage of human attention. A human-centered paradigm shifts control back to the end user.</p>`,
  },
  {
    id: 5,
    slug: `reclaiming-our-digital-selves-hccfs-vision-for-a-human-centered-top-level-domain`,
    title: `Reclaiming Our Digital Selves: HCCF's Vision for a Human-Centered Top-Level Domain`,
    author: `Riley O'Donnell`,
    date: `2026-06-21T00:00:00`,
    excerpt: `The Internet is the most powerful communication tool ever created, yet the infrastructure underpinning it has been leveraged by the...`,
    content: `<p>The Internet is the most powerful communication tool ever created. Establishing digital sovereignty requires reimagining public core infrastructure like top-level domains.</p>`,
  },
  {
    id: 6,
    slug: "diverting-the-momentum",
    title: "Diverting the Momentum",
    date: "2026-09-30T00:00:00",
    excerpt: "",
    content: "",
  },
];

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  rsquo: "’",
  lsquo: "‘",
  rdquo: "”",
  ldquo: "“",
  ndash: "–",
  mdash: "—",
};

function decodeHtmlEntities(input: string): string {
  if (typeof document !== "undefined") {
    const textarea = document.createElement("textarea");
    textarea.innerHTML = input;
    return textarea.value;
  }

  return input
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16))
    )
    .replace(
      /&([a-z]+);/gi,
      (match, name) => NAMED_ENTITIES[name.toLowerCase()] ?? match
    );
}

function plain(html: string = "") {
  const withoutTags = String(html).replace(/<[^>]+>/g, "");
  return decodeHtmlEntities(withoutTags);
}

export function slugKey(s: string = "") {
  return plain(s)
    .normalize("NFKD")
    .toLowerCase()
    .replace(/^\s*\d+\s*[.\-–:)]+\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function seriesEntry(
  post: Pick<BlogPost, "slug" | "title">
): SeriesEntry | undefined {
  return series.find(
    (x) => x.key === slugKey(post.slug) || x.key === slugKey(post.title)
  );
}

function html(value: RenderedHtml | string | undefined): string {
  return typeof value === "object" ? value?.rendered || "" : value || "";
}

export function normalizePost(
  raw: WordPressPost | SavedPreview,
  offline = false
): BlogPost {
  const title = plain(html(raw.title));
  const slug = raw.slug || slugKey(title);
  const entry = seriesEntry({ slug, title });
  const date = String(raw.date || "");
  const datePath = date.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const path =
    entry?.path ||
    (datePath
      ? `/${datePath[1]}/${datePath[2]}/${datePath[3]}/${slug}/`
      : `/blog/${slug}/`);
  const content = html(raw.content);
  const excerpt = html(raw.excerpt);
  const words = plain(content || excerpt)
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const displayDate = datePath
    ? new Date(
        `${datePath[1]}-${datePath[2]}-${datePath[3]}T12:00:00Z`
      ).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : date;

  return {
    id: raw.id,
    slug,
    title: entry?.title || title,
    path,
    content,
    excerpt,
    author:
      ("_embedded" in raw && raw._embedded?.author?.[0]?.name) ||
      (typeof raw.author === "string" ? raw.author : ""),
    date: displayDate,
    sortDate: date,
    readTime: Math.max(1, Math.ceil(words / 200)),
    offline,
  };
}

export async function loadPosts(): Promise<BlogPost[]> {
  const live = (await fetchPosts()).map((x) => normalizePost(x));
  const offline = fallback.map((x) => normalizePost(x, true));
  // Keep real WordPress records authoritative; add only missing known articles as clearly marked previews.
  const keys = new Set(live.map((x) => seriesEntry(x)?.key || slugKey(x.slug)));
  const missing = offline.filter(
    (x) => !keys.has(seriesEntry(x)?.key || slugKey(x.slug))
  );
  return [...live, ...missing].sort((a, b) =>
    b.sortDate.localeCompare(a.sortDate)
  );
}

export function findPost(
  posts: BlogPost[],
  slug: string,
  path: string
): BlogPost | undefined {
  return (
    posts.find(
      (x) =>
        x.path.replace(/\/$/, "").toLowerCase() ===
        path.replace(/\/$/, "").toLowerCase()
    ) ||
    posts.find(
      (x) =>
        slugKey(x.slug) === slugKey(slug) ||
        seriesEntry(x)?.key === slugKey(slug)
    )
  );
}