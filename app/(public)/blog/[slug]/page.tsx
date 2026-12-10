'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { postBySlug } from '../../../../lib/data';
import { useStore } from '../../../../lib/store';

export default function BlogPostPage() {
  const params = useParams();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const [data] = useStore();
  const post = postBySlug(slug ?? '', data.posts);

  if (!post) {
    return (
      <section className="section">
        <h2>Post not found</h2>
        <p>This post is no longer published.</p>
        <Link href="/blog" className="btn btn-green">
          Back to the blog →
        </Link>
      </section>
    );
  }

  return (
    <section className="section" style={{ maxWidth: 820 }}>
      <p className="eyebrow">Blog</p>
      <h2>{post.title}</h2>
      <p style={{ color: 'var(--muted)', fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>
        {post.date} · Sample post
      </p>
      <div className="post-body" style={{ marginTop: 24 }}>
        {post.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      <div style={{ marginTop: 32 }}>
        <Link href="/blog" className="btn btn-outline">
          ← Back to the blog
        </Link>{' '}
        <Link href="/land" className="btn btn-gold">
          Browse land →
        </Link>
      </div>
    </section>
  );
}
