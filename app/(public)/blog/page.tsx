'use client';

import Link from 'next/link';
import { useStore } from '../../../lib/store';

export default function BlogPage() {
  const [data] = useStore();
  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Blog</p>
        <h2>Land news, market updates &amp; buyer tips</h2>
        <p>Sample posts — Westrako will replace these with their real news and advice.</p>
      </div>
      {data.posts.length === 0 ? (
        <p className="empty">No posts yet.</p>
      ) : (
        <div className="grid-3">
          {data.posts.map((post) => (
            <article key={post.id} className="post-card">
              <p className="date">{post.date}</p>
              <h3>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 13 }}>{post.excerpt}</p>
              <div style={{ marginTop: 14 }}>
                <Link href={`/blog/${post.slug}`} className="btn btn-outline btn-sm">
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
