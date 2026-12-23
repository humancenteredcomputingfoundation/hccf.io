import { Link } from "react-router-dom";
import { series, seriesTitle, seriesEntry } from "../services/blogData";
import type { BlogPost } from "../types/blog";

interface BlogSeriesProps {
  posts?: BlogPost[];
  current?: BlogPost;
}
export default function BlogSeries({ posts = [], current }: BlogSeriesProps) {
  const active = current && seriesEntry(current);
  return (
    <section
      className={"blog-series" + (active ? " blog-series-inline" : "")}
      aria-label="Five-part article series"
    >
      <h2>{seriesTitle}</h2>
      <p>
        A five-part series. Read the articles in order, or jump to any part.
      </p>
      <ol className="blog-series-list">
        {series.map((entry) => {
          const post = posts.find(
            (item) => seriesEntry(item)?.key === entry.key
          );
          return (
            <li key={entry.key}>
              <span className="blog-series-number">Part {entry.part}</span>
              <Link
                to={post?.path || entry.path}
                aria-current={active?.key === entry.key ? "page" : undefined}
              >
                {entry.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
