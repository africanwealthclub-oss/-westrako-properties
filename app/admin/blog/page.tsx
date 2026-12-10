'use client';

import { useState } from 'react';
import type { BlogPost } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const EMPTY: BlogPost = { id: '', slug: '', title: '', date: '', excerpt: '', body: [''] };

export default function AdminBlogPage() {
  const [data, update] = useStore();
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<BlogPost>(EMPTY);

  const slugify = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  const openNew = () => {
    setForm({ ...EMPTY, id: `post-${Date.now()}`, date: new Date().toISOString().slice(0, 10) });
    setEditing(null);
  };

  const openEdit = (p: BlogPost) => {
    setForm({ ...p, body: [...p.body] });
    setEditing(p);
  };

  const save = () => {
    if (!form.title.trim()) return;
    const post = { ...form, slug: form.slug || slugify(form.title) };
    const next = editing
      ? { ...data, posts: data.posts.map((p) => (p.id === post.id ? post : p)) }
      : { ...data, posts: [post, ...data.posts] };
    update(next);
    setForm(EMPTY);
    setEditing(null);
  };

  const remove = (id: string) => {
    if (!window.confirm('Delete this post?')) return;
    update({ ...data, posts: data.posts.filter((p) => p.id !== id) });
  };

  return (
    <div>
      <div className="panel-head">
        <h2 style={{ fontFamily: 'var(--display)', fontSize: 20 }}>Blog posts</h2>
        <button className="btn btn-gold btn-sm" onClick={openNew}>
          + New post
        </button>
      </div>
      <div className="panel">
        {data.posts.length === 0 ? (
          <p className="empty">No posts yet.</p>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Title</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.posts.map((p) => (
                  <tr key={p.id}>
                    <td>{p.date}</td>
                    <td>
                      <b>{p.title}</b>
                      <br />
                      <span style={{ color: 'var(--muted)', fontSize: 12 }}>{p.excerpt}</span>
                    </td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      <button className="btn btn-outline btn-sm" onClick={() => openEdit(p)}>
                        Edit
                      </button>{' '}
                      <button className="btn btn-outline btn-sm" onClick={() => remove(p.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {form.id !== '' && (
        <div className="modal-backdrop" onClick={() => { setForm(EMPTY); setEditing(null); }}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing ? 'Edit post' : 'New post'}</h2>
            <div className="field">
              <label htmlFor="b-title">Title</label>
              <input id="b-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="b-excerpt">Excerpt</label>
              <input id="b-excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="b-body">Body (one paragraph per line)</label>
              <textarea
                id="b-body"
                value={form.body.join('\n\n')}
                onChange={(e) => setForm({ ...form, body: e.target.value.split(/\n\s*\n/) })}
                style={{ minHeight: 200 }}
              />
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-gold" onClick={save}>
                Save post
              </button>
              <button className="btn btn-outline" onClick={() => { setForm(EMPTY); setEditing(null); }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
