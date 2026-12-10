import Link from 'next/link';
import { LOCATIONS } from '../../../lib/data';

export default function AboutPage() {
  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">About Westrako Properties</p>
        <h2>Land you can verify, from people you can reach</h2>
        <p>
          Westrako Properties Limited sells registered land across Greater Accra — Shai Hills,
          Dawhenya, Tsopoli, Afienya, Oyibi and Tema Community 25.
        </p>
      </div>

      <div className="grid-2">
        <div className="plan-card">
          <h3>What we do</h3>
          <p style={{ color: 'var(--muted)', fontSize: 14, lineHeight: 1.8 }}>
            We help buyers own land without the usual stress: clear documents, free site viewing,
            and payment plans that work with real budgets. Every plot is sold as registered land
            with a site plan and indenture, and every buyer is encouraged to verify the
            documents with their own lawyer or surveyor before paying.
          </p>
        </div>
        <div className="plan-card">
          <h3>How we work</h3>
          <ul>
            <li>Free site viewing — see the land first</li>
            <li>50% allocation, balance over 6 months</li>
            <li>Car-swap offer for buyers with a car to trade</li>
            <li>20% discount promo on all land</li>
            <li>Documents: site plan &amp; indenture</li>
          </ul>
        </div>
      </div>

      <div className="section" style={{ padding: '48px 0 0' }}>
        <div className="section-head">
          <p className="eyebrow">Our locations</p>
          <h2>Where we sell</h2>
        </div>
        <div className="locations">
          {LOCATIONS.map((loc) => (
            <Link key={loc} href={`/land?location=${encodeURIComponent(loc)}`} className="location-card">
              <h3>{loc}</h3>
              <span>View land in {loc} →</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="note" style={{ marginTop: 40 }}>
        This demo page uses sample text. Westrako will replace it with their real company story,
        years of experience and team details.
      </div>

      <div style={{ marginTop: 28 }}>
        <Link href="/land" className="btn btn-green">
          Browse land →
        </Link>{' '}
        <Link href="/contact" className="btn btn-outline">
          Contact us →
        </Link>
      </div>
    </section>
  );
}
