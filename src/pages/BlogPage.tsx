import { Link } from 'react-router-dom';
import BlogSeries from '../components/BlogSeries';
import { useBlogPosts } from '../hooks/useBlogPosts';
import { normalizePost, seriesEntry } from '../services/blogData';
import type { BlogPost, WordPressPost } from '../types/blog';

type IncomingPost = BlogPost | WordPressPost;

function toBlogPost(post: IncomingPost): BlogPost {
  const isRawWordPress =
    (typeof post.title === 'object' && post.title !== null && 'rendered' in post.title) ||
    !('path' in post) ||
    !post.path;

  return isRawWordPress ? normalizePost(post as WordPressPost) : (post as BlogPost);
}

function BlogSkeleton() {
  return (
    <div className="skeleton-grid">
      {[1, 2, 3, 4, 5, 6].map((index) => (
        <div className="skeleton-card" key={index}>
          <div>
            <div className="skeleton-box skeleton-meta" />
            <div className="skeleton-box skeleton-title" />
            <div className="skeleton-box skeleton-title-short" />
            <div className="skeleton-box skeleton-line" />
            <div className="skeleton-box skeleton-line" />
            <div className="skeleton-box skeleton-line-short" />
          </div>
          <div className="skeleton-box skeleton-button" />
        </div>
      ))}
    </div>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  const entry = seriesEntry(post);
  const metadata = [
    post.author,
    post.date,
    !post.offline && `${post.readTime} min read`,
    entry && `Series · Part ${entry.part}`,
    post.offline && 'Saved preview',
  ]
    .filter(Boolean)
    .join(' • ');

  return (
    <article className="blog-card">
      <div>
        <span className="blog-meta">{metadata}</span>
        <h2 className="blog-card-title">
          <Link to={post.path}>{post.title}</Link>
        </h2>
        {/* <div className="blog-excerpt" dangerouslySetInnerHTML={{__html: post.excerpt || (post.offline ? 'Article text is temporarily unavailable.' : '')}} /> */}
      </div>
      <Link to={post.path} className="blog-read-more">
        {post.offline ? 'View Saved Preview →' : 'Read Full Article →'}
      </Link>
    </article>
  );
}

export default function BlogPage({ initialPosts }: { initialPosts?: IncomingPost[] }) {
  const { posts, loading } = useBlogPosts();
  const sourcePosts = posts.length ? posts : initialPosts ?? [];
  const displayPosts = sourcePosts.map(toBlogPost);
  const showSkeleton = loading && displayPosts.length === 0;

  return (
    <div className="blog-page">
      <section className="blog-hero-section">
        <div className="section-container">
          <span className="blog-tag">Blog &amp; News</span>
          <h1 className="blog-hero-title">Latest Updates &amp; Perspectives</h1>
        </div>
      </section>
      <section className="blog-feed-section">
        <div className="section-container">
          <BlogSeries posts={displayPosts} />
          <h2 className="blog-feed-heading">All articles</h2>
          {showSkeleton ? (
            <BlogSkeleton />
          ) : (
            <>
              {displayPosts.some((post) => post.offline) && (
                <p className="blog-source-notice" role="status">
                  Some articles could not be retrieved from WordPress. Saved previews are marked below; full text requires a connection to WordPress.
                </p>
              )}
              <div className="blog-grid">
                {displayPosts.map((post) => (
                  <BlogCard key={post.path || post.slug || String(post.id)} post={post} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}