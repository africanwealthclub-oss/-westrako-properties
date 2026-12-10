'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { listingById } from '../../../../lib/data';
import { useStore } from '../../../../lib/store';

export default function LandDetailPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const [data] = useStore();
  const plot = listingById(id ?? '', data.listings);

  if (!plot) {
    return (
      <section className="section">
        <h2>Plot not found</h2>
        <p>This plot is no longer listed.</p>
        <Link href="/land" className="btn btn-green">
          Back to all land →
        </Link>
      </section>
    );
  }

  const similar = data.listings.filter((l) => l.id !== plot.id && l.location === plot.location).slice(0, 3);
  const whatsapp = data.settings.whatsappNumber
    ? `https://wa.me/${data.settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello Westrako Properties, I am interested in ${plot.title} (${plot.location}, ${plot.size}). Please send me details.`)}`
    : null;

  return (
    <>
      <div className="detail-hero" style={{ backgroundImage: `url(${plot.image})` }} />
      <div className="detail-wrap">
        <div>
          <span className="badge badge-sample">Sample listing</span>{' '}
          <span
            className={`badge badge-${plot.status === 'Available' ? 'available' : plot.status === 'Reserved' ? 'reserved' : 'sold'}`}
          >
            {plot.status}
          </span>
          <h2 style={{ marginTop: 14 }}>{plot.title}</h2>
          <p className="card-meta">
            {plot.location} · {plot.size} · {plot.type}
          </p>
          <p style={{ fontSize: 15, lineHeight: 1.8 }}>{plot.description}</p>
          <div className="facts">
            <div className="fact">
              <span>Location</span>
              <b>{plot.location}</b>
            </div>
            <div className="fact">
              <span>Size</span>
              <b>{plot.size}</b>
            </div>
            <div className="fact">
              <span>Status</span>
              <b>{plot.status}</b>
            </div>
          </div>
          <h3 style={{ fontFamily: 'var(--display)' }}>What is included</h3>
          <ul className="check-list">
            {plot.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="note">
            Sample listing. Price, availability and photos are placeholders until Westrako
            confirms the real details for this plot.
          </div>
          {similar.length > 0 && (
            <>
              <h3 style={{ fontFamily: 'var(--display)', marginTop: 36 }}>More land in {plot.location}</h3>
              <div className="grid-3" style={{ marginTop: 16 }}>
                {similar.map((s) => (
                  <article key={s.id} className="card">
                    <Link href={`/land/${s.id}`}>
                      <div className="card-img" style={{ backgroundImage: `url(${s.image})` }} />
                    </Link>
                    <div className="card-body">
                      <h3>
                        <Link href={`/land/${s.id}`}>{s.title}</Link>
                      </h3>
                      <p className="card-meta">
                        {s.size} · {s.status}
                      </p>
                      <p className="price-line">Price on enquiry</p>
                    </div>
                  </article>
                ))}
              </div>
            </>
          )}
          <div style={{ marginTop: 28 }}>
            <Link href="/land" className="btn btn-outline">
              ← View all land
            </Link>
          </div>
        </div>
        <aside className="side-card">
          <h3>Enquire about this plot</h3>
          <p className="price-line" style={{ margin: '0 0 6px' }}>
            Price on enquiry
          </p>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>
            {plot.location} · {plot.size} · {plot.status}
          </p>
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
              style={{ width: '100%', marginBottom: 10 }}
            >
              💬 WhatsApp us about this plot
            </a>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>
              WhatsApp enquiries open once Westrako adds their WhatsApp number in the admin
              settings.
            </p>
          )}
          <Link
            href={`/contact?plot=${encodeURIComponent(plot.title)}`}
            className="btn btn-green"
            style={{ width: '100%', marginBottom: 10 }}
          >
            Send an enquiry →
          </Link>
          <a
            href="https://www.instagram.com/westrakoproperties/"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
            style={{ width: '100%' }}
          >
            Chat on Instagram
          </a>
          <div className="note">
            Book a free site viewing before you decide — see the plot, check the boundaries and
            the documents first.
          </div>
        </aside>
      </div>
    </>
  );
}
