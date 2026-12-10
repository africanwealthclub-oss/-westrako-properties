'use client';

import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { LOCATIONS } from '../../../lib/data';
import { useStore } from '../../../lib/store';

function ListingsInner() {
  const [data] = useStore();
  const searchParams = useSearchParams();
  const initialLocation = searchParams.get('location') ?? 'All locations';
  const [location, setLocation] = useState(initialLocation);
  const [status, setStatus] = useState('All statuses');
  const [size, setSize] = useState('All sizes');

  const filtered = useMemo(() => {
    return data.listings.filter((l) => {
      if (location !== 'All locations' && l.location !== location) return false;
      if (status !== 'All statuses' && l.status !== status) return false;
      if (size !== 'All sizes' && l.size !== size) return false;
      return true;
    });
  }, [data.listings, location, status, size]);

  const sizes = [...new Set(data.listings.map((l) => l.size))];

  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Land for sale</p>
        <h2>Available land across Greater Accra</h2>
        <p>
          Sample listings — Westrako will replace these with their real plots, prices and photos.
          Every price is shown as &ldquo;Price on enquiry&rdquo; until Westrako confirms it.
        </p>
      </div>

      <div className="filters">
        <select value={location} onChange={(e) => setLocation(e.target.value)} aria-label="Filter by location">
          <option>All locations</option>
          {LOCATIONS.map((loc) => (
            <option key={loc}>{loc}</option>
          ))}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option>All statuses</option>
          <option>Available</option>
          <option>Reserved</option>
          <option>Sold</option>
        </select>
        <select value={size} onChange={(e) => setSize(e.target.value)} aria-label="Filter by size">
          <option>All sizes</option>
          {sizes.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <p style={{ color: 'var(--muted)', fontSize: 13 }}>
        {filtered.length} plot{filtered.length === 1 ? '' : 's'} found
      </p>

      {filtered.length === 0 ? (
        <p className="empty">No plots match these filters. Try a different location or status.</p>
      ) : (
        <div className="grid-3">
          {filtered.map((plot) => (
            <article key={plot.id} className="card">
              <Link href={`/land/${plot.id}`}>
                <div className="card-img" style={{ backgroundImage: `url(${plot.image})` }} />
              </Link>
              <div className="card-body">
                <span className="badge badge-sample">Sample listing</span>{' '}
                <span
                  className={`badge badge-${plot.status === 'Available' ? 'available' : plot.status === 'Reserved' ? 'reserved' : 'sold'}`}
                >
                  {plot.status}
                </span>
                <h3>
                  <Link href={`/land/${plot.id}`}>{plot.title}</Link>
                </h3>
                <p className="card-meta">
                  {plot.location} · {plot.size} · {plot.type}
                </p>
                <p>{plot.description}</p>
                <p className="price-line">Price on enquiry</p>
                <div style={{ marginTop: 14 }}>
                  <Link href={`/land/${plot.id}`} className="btn btn-outline btn-sm">
                    View plot →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default function ListingsPage() {
  return (
    <Suspense>
      <ListingsInner />
    </Suspense>
  );
}
