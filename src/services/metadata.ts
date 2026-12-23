import { routeMetadata } from './routeMetadata';
import { defaultHost } from './siteConfig';

const canonicalOrigin = `https://${defaultHost}`;
import type { BlogPost } from "../types/blog";

const cleanPath = (path: string) => path.replace(/\/+$/, '') || '/';
function setMeta({title, description, canonical, noindex=false}: {title: string; description?: string; canonical: string; noindex?: boolean}) {
  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description || "");
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
  let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (noindex && !robots) {
    robots = document.createElement('meta'); robots.name = 'robots'; document.head.append(robots);
  }
  if (robots) {
    if (noindex) robots.content = 'noindex';
    else robots.remove();
  }
}
export function setRouteMetadata(pathname: string) {
  const path = cleanPath(pathname);
  const aliases: Record<string, string> = {'/about-us':'/about','/self':'/self-gtld','/gtld-journey':'/self-gtld'};
  const alias = aliases[path] || path;
  const data = routeMetadata[alias];
  if (data) return setMeta({...data, canonical:canonicalOrigin + (alias==='/'?'/':alias+'/')});
  if (/^\/(blog\/[^/]+|\d{4}\/\d{2}\/\d{2}\/[^/]+)$/.test(path)) {
    return setMeta({title:'Blog & News | HCCF', description:'Articles from the Human-Centered Computing Foundation.',canonical:canonicalOrigin+path+'/'});
  }
  setMeta({title:'Page not found | HCCF', description:'', canonical:canonicalOrigin+path, noindex:true});
}
export function setArticleMetadata(post: BlogPost) {
  const excerpt = new DOMParser().parseFromString(post.excerpt || '', 'text/html').body.textContent?.trim();
  const saved = routeMetadata[cleanPath(post.path)];
  setMeta({title:post.title+' | HCCF',description:excerpt || saved?.description || '',canonical:canonicalOrigin+post.path});
}
