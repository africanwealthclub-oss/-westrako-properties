'use client';

import Link from 'next/link';
import { useStore } from '../../lib/store';

export default function AdminOverviewPage() {
  const [data] = useStore();
  const available = data.listings.filter((l) => l.status === 'Available').length;
  const unread = data.enquiries.filter((e) => !e.read).length;
  const recentEnquiries = [...data.enquiries].slice(0, 5);

  return (
    <div>
      <div className="kpis">
        <div className="kpi">
          <b>{data.listings.length}</b>
          <span>Total listings</span>
        </div>
        <div className="kpi">
          <b>{available}</b>
          <span>Available plots</span>
        </div>
        <div className="kpi">
          <b>{data.enquiries.length}</b>
          <span>Enquiries ({unread} unread)</span>
        </div>
        <div className="kpi">
          <b>{data.posts.length}</b>
          <span>Blog posts</span>
        </div>
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2>Recent enquiries</h2>
          <Link href="/admin/enquiries" className="btn btn-outline btn-sm">
            View all
          </Link>
        </div>
        {recentEnquiries.length === 0 ? (
          <p className="empty">
            No enquiries yet. Enquiries from the public contact form appear here.
          </p>
        ) : (
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Interested in</th>
                </tr>
              </thead>
              <tbody>
                {recentEnquiries.map((e) => (
                  <tr key={e.id}>
                    <td>{e.date}</td>
                    <td>{e.name}</td>
                    <td>{e.phone}</td>
                    <td>{e.plot || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="panel">
        <h2>Quick actions</h2>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>
          Add a real listing, update a price status, or write a blog post. Changes show on the
          public site immediately in this browser.
        </p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link href="/admin/listings" className="btn btn-green btn-sm">
            Manage listings →
          </Link>
          <Link href="/admin/blog" className="btn btn-outline btn-sm">
            Manage blog →
          </Link>
          <Link href="/admin/settings" className="btn btn-outline btn-sm">
            Add WhatsApp &amp; phone →
          </Link>
        </div>
      </div>
    </div>
  );
}
