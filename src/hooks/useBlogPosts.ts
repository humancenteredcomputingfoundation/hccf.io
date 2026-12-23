import { useEffect, useState } from 'react';
import { loadPosts } from '../services/blogData';
import type { BlogPost } from '../types/blog';

/** Load posts on mount or article change, ignoring responses after unmount. */
export function useBlogPosts(routeKey = '') {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    loadPosts().then(result => { if (active) setPosts(result); })
      .catch(error => console.error('Unable to load articles', error))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [routeKey]);
  return { posts, loading };
}
