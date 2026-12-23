import { useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import BlogSeries from '../components/BlogSeries';
import { useBlogPosts } from '../hooks/useBlogPosts';
import { findPost, seriesEntry } from '../services/blogData';
import { setArticleMetadata } from '../services/metadata';
import NotFoundPage from './NotFoundPage';

function ArticleSkeleton() {
  return <div className="blog-page">
    <section className="blog-hero-section"><div className="section-container">
      <span className="blog-tag">Blog &amp; News</span>
      <div className="skeleton-box skeleton-title" style={{width:'70%',height:'48px',marginTop:'0.5rem'}} />
    </div></section>
    <section className="blog-feed-section"><div className="section-container"><div className="single-post-container">
      <div className="skeleton-box skeleton-button" style={{width:'140px',height:'36px',marginBottom:'2.5rem'}} />
      {[0,1,2,3,4,5].map(i => <div key={i} className={`skeleton-box skeleton-line${i===2 || i===5 ? '-short' : ''}`} style={{height:'20px',marginBottom:i===2?'2.5rem':'1rem'}} />)}
    </div></div></section>
  </div>;
}
export default function BlogPostPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { posts, loading } = useBlogPosts(pathname);
  const post = findPost(posts, slug, pathname);
  useEffect(() => { if (!loading && post) setArticleMetadata(post); }, [loading, post]);
  if (loading) return <ArticleSkeleton />;
  if (!post) return <NotFoundPage />;
  const index = posts.indexOf(post);
  const previous = index < posts.length-1 ? posts[index+1] : undefined;
  const next = index > 0 ? posts[index-1] : undefined;
  return <div className="blog-page">
    <section className="blog-hero-section"><div className="section-container">
      <span className="blog-tag">Blog &amp; News</span>
      <h1 className="blog-hero-title">{post.title}</h1>
      <span className="blog-meta">{[post.author,post.date,post.offline?'Saved preview':`${post.readTime} min read`].filter(Boolean).join(' • ')}</span>
    </div></section>
    <section className="blog-feed-section"><div className="section-container"><div className="single-post-container">
      <button onClick={() => navigate('/blog')} className="blog-back-btn">← Back to Articles</button>
      {post.offline ? <div>
        <p className="blog-source-notice" role="status">WordPress could not supply this article. This is a saved preview, not the full article.</p>
        <article className="single-post-content" dangerouslySetInnerHTML={{__html:post.content||post.excerpt||'<p>Article text is temporarily unavailable.</p>'}} />
      </div> : <article className="single-post-content" dangerouslySetInnerHTML={{__html:post.content}} />}
      {seriesEntry(post) && <BlogSeries posts={posts} current={post} />}
      <div className="post-nav-container">
        {previous ? <button onClick={() => navigate(previous.path)} className="post-nav-btn prev"><span className="post-nav-label">← Previous Article</span><span className="post-nav-title">{previous.title}</span></button> : <div />}
        {next ? <button onClick={() => navigate(next.path)} className="post-nav-btn next"><span className="post-nav-label">Next Article →</span><span className="post-nav-title">{next.title}</span></button> : <div />}
      </div>
    </div></div></section>
  </div>;
}
