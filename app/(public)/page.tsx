'use client';

import Link from 'next/link';
import { LAND_IMAGES, LOCATIONS, seedListings } from '../../lib/data';

export default function HomePage() {
  const featured = seedListings.filter((l) => l.featured);
  return (
    <>
      <section className="hero">
        <div className="hero-img" style={{ backgroundImage: `url(${LAND_IMAGES.fieldSunset})` }} />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-eyebrow">Westrako Properties — Greater Accra, Ghana</p>
          <h1>
            Own land in Ghana, <em>on your terms.</em>
          </h1>
          <p className="hero-copy">
            Registered, documented plots in Shai Hills, Dawhenya, Tsopoli, Afienya, Oyibi and
            Tema Community 25. Pay 50% to get allocated, spread the rest over 6 months — or swap
            your car for land.
          </p>
          <div className="hero-actions">
            <Link href="/land" className="btn btn-gold">
              Browse Land for Sale →
            </Link>
            <Link href="/plans" className="btn btn-light">
              See Payment Plans
            </Link>
          </div>
        </div>
      </section>

      <div className="promo-strip">
        <span>20% OFF</span> — limited-time discount on all land. Book a free site viewing today.
      </div>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Featured land</p>
          <h2>Plots ready for you</h2>
          <p>
            Sample listings — Westrako will replace these with their real plots, prices and
            photos. Every plot is sold as registered land with a site plan and indenture.
          </p>
        </div>
        <div className="grid-3">
          {featured.map((plot) => (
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
                <p className="price-line">Price on enquiry</p>
              </div>
            </article>
          ))}
        </div>
        <div style={{ marginTop: 28 }}>
          <Link href="/land" className="btn btn-green">
            View all land →
          </Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="eyebrow">Where we sell</p>
          <h2>Six locations, one promise</h2>
          <p>Registered land, clear documents, and a team that shows you the plot before you pay.</p>
        </div>
        <div className="locations">
          {LOCATIONS.map((loc) => (
            <Link key={loc} href={`/land?location=${encodeURIComponent(loc)}`} className="location-card">
              <h3>{loc}</h3>
              <span>View land in {loc} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="eyebrow">How it works</p>
          <h2>From viewing to allocation in three steps</h2>
        </div>
        <div className="steps">
          <div className="step">
            <b>1</b>
            <h3>Book a free site viewing</h3>
            <p>Pick a location, come and see the land with your own eyes. No payment, no pressure.</p>
          </div>
          <div className="step">
            <b>2</b>
            <h3>Pay 50% and get allocated</h3>
            <p>Agree the price, pay half, and the plot is marked out and allocated in your name.</p>
          </div>
          <div className="step">
            <b>3</b>
            <h3>Spread the rest over 6 months</h3>
            <p>Pay the balance in monthly installments while your documents are processed.</p>
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <Link href="/plans" className="btn btn-outline">
            Read the payment plans →
          </Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="eyebrow">Why Westrako</p>
          <h2>Land you can verify, terms you can afford</h2>
        </div>
        <div className="grid-3">
          <div className="step">
            <h3>Registered land</h3>
            <p>Site plan and indenture on every plot. Documents you can take to a lawyer or surveyor.</p>
          </div>
          <div className="step">
            <h3>Flexible payment</h3>
            <p>50% allocation, 6-month installments, or swap your car for land. Choose what works for you.</p>
          </div>
          <div className="step">
            <h3>Free site viewing</h3>
            <p>See the plot, check the boundaries and the access road before you commit to anything.</p>
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <Link href="/contact" className="btn btn-gold">
            Enquire now →
          </Link>
        </div>
      </section>
    </>
  );
}
