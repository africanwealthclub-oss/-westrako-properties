'use client';

import Link from 'next/link';
import { LAND_IMAGES, LOCATION_SHOWCASE, seedListings, seedPosts } from '../../lib/data';

const FAQS = [
  {
    q: 'Can I view the land before I pay anything?',
    a: 'Yes. Site viewing is free, with no payment and no pressure. Pick a location, come and see the plot with your own eyes, and decide afterwards.',
  },
  {
    q: 'How does the 50% allocation plan work?',
    a: 'Agree the price, pay 50% and the plot is marked out and allocated in your name. The remaining 50% is spread over six months in monthly installments.',
  },
  {
    q: 'What does "Price on enquiry" mean?',
    a: 'Prices vary by location, size and plot, so we confirm the price for the exact plot you want. Enquire and we will confirm it in writing before you pay anything.',
  },
  {
    q: 'Can I swap my car for land?',
    a: 'Yes — under our car-swap offer you bring your car, we agree a value together, and that value counts towards your plot. Ask us for the details.',
  },
  {
    q: 'What do I get when I buy a plot?',
    a: 'Every plot comes with a free site viewing, a plot marked out on the ground, a written agreement covering the price and payment terms, and a receipt for every payment in your name. Exact inclusions vary by plot — ask us for the written details before you pay.',
  },
  {
    q: 'How do I start?',
    a: 'Send an enquiry or message us on Instagram, tell us which location interests you, and we will arrange a free site viewing. There is no cost and no obligation.',
  },
];

export default function HomePage() {
  const featured = seedListings.filter((l) => l.featured);
  const latestPosts = [...seedPosts].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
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
          <p>
            Sample photos — Westrako will replace these with real photos of each location.
            Registered land, clear documents, and a team that shows you the plot before you pay.
          </p>
        </div>
        <div className="grid-3">
          {LOCATION_SHOWCASE.map((loc) => (
            <article key={loc.location} className="card">
              <Link href={`/land?location=${encodeURIComponent(loc.location)}`}>
                <div className="card-img" style={{ backgroundImage: `url(${loc.image})` }} />
              </Link>
              <div className="card-body">
                <span className="badge badge-sample">Sample photo</span>
                <h3 style={{ marginTop: 10 }}>
                  <Link href={`/land?location=${encodeURIComponent(loc.location)}`}>
                    {loc.location}
                  </Link>
                </h3>
                <p>{loc.blurb}</p>
                <Link
                  href={`/land?location=${encodeURIComponent(loc.location)}`}
                  style={{ color: 'var(--gold-dark)', fontSize: 12, fontWeight: 700 }}
                >
                  View land in {loc.location} →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="eyebrow">How buying land works</p>
          <h2>From viewing to allocation in four steps</h2>
          <p>Simple, transparent, and in writing at every step. No payment is due until you have seen the land.</p>
        </div>
        <div className="steps steps-4">
          <div className="step">
            <b>1</b>
            <h3>Book a free site viewing</h3>
            <p>Pick a location, come and see the land with your own eyes. No payment, no pressure.</p>
          </div>
          <div className="step">
            <b>2</b>
            <h3>Choose your plot &amp; agree the price</h3>
            <p>Pick the plot that suits you and agree the price in writing before anything is paid.</p>
          </div>
          <div className="step">
            <b>3</b>
            <h3>Pay 50% and get allocated</h3>
            <p>Pay half, and the plot is marked out and allocated in your name.</p>
          </div>
          <div className="step">
            <b>4</b>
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
          <p className="eyebrow">Why buy with Westrako</p>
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
          <div className="step">
            <h3>Clear written terms</h3>
            <p>Price, payment dates and allocation agreed in writing before you pay. No surprises later.</p>
          </div>
          <div className="step">
            <h3>Receipt for every payment</h3>
            <p>Every payment — deposit, allocation, installments — comes with a receipt in your name.</p>
          </div>
          <div className="step">
            <h3>A team that answers</h3>
            <p>Questions before, during and after your purchase. Message us on Instagram or send an enquiry.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="eyebrow">What every plot includes</p>
          <h2>Everything you need to buy with confidence</h2>
          <p>
            The same straightforward package on every plot. Exact inclusions vary by plot — ask us
            for the written details before you pay.
          </p>
        </div>
        <div className="grid-3">
          <div className="step">
            <h3>✓ Free site viewing</h3>
            <p>Visit the land, walk the boundaries and check the access road before you pay anything.</p>
          </div>
          <div className="step">
            <h3>✓ Plot marked out on the ground</h3>
            <p>Your plot is marked out and allocated in your name once the first payment is made.</p>
          </div>
          <div className="step">
            <h3>✓ Written agreement</h3>
            <p>Price and payment terms agreed in writing, so both sides know exactly where they stand.</p>
          </div>
          <div className="step">
            <h3>✓ Receipt for every payment</h3>
            <p>Every payment comes with a receipt in your name — keep them with your documents.</p>
          </div>
          <div className="step">
            <h3>✓ Flexible payment options</h3>
            <p>50% allocation with 6-month installments, or swap your car for land.</p>
          </div>
          <div className="step">
            <h3>✓ Help after you buy</h3>
            <p>We stay in touch while your documents are processed and answer questions at any stage.</p>
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <Link href="/contact" className="btn btn-gold">
            Enquire now →
          </Link>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="eyebrow">Questions, answered</p>
          <h2>Frequently asked questions</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((item) => (
            <div key={item.q} className="faq-item">
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 20, color: 'var(--muted)', fontSize: 13 }}>
          Still unsure? <Link href="/contact" style={{ color: 'var(--gold-dark)', fontWeight: 700 }}>Send an enquiry →</Link>
        </p>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <p className="eyebrow">From the blog</p>
          <h2>Land news &amp; buyer tips</h2>
          <p>Sample posts — Westrako will replace these with their real news and advice.</p>
        </div>
        <div className="grid-3">
          {latestPosts.map((post) => (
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
        <div style={{ marginTop: 28 }}>
          <Link href="/blog" className="btn btn-green">
            View all posts →
          </Link>
        </div>
      </section>
    </>
  );
}
