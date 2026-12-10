import Link from 'next/link';

export default function PlansPage() {
  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Payment plans</p>
        <h2>Flexible ways to own your land</h2>
        <p>
          You do not need the full amount at once. Choose the plan that fits you — and remember,
          the 20% discount promo is running now.
        </p>
      </div>

      <div className="grid-3">
        <div className="plan-card featured">
          <span className="badge badge-gold">Most popular</span>
          <h3 style={{ marginTop: 12 }}>50% Allocation Plan</h3>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>
            Pay half, get allocated, spread the rest over 6 months.
          </p>
          <ul>
            <li>Pay 50% of the agreed price</li>
            <li>Plot allocated in your name</li>
            <li>Balance spread over 6 months</li>
            <li>Documents processed as payments complete</li>
            <li>Free site viewing before you pay</li>
          </ul>
        </div>
        <div className="plan-card">
          <h3>Outright Purchase</h3>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>
            Pay in full and move straight to documentation.
          </p>
          <ul>
            <li>One payment, full ownership process</li>
            <li>Fastest route to your documents</li>
            <li>Best price under the 20% promo</li>
            <li>Site plan &amp; indenture included</li>
          </ul>
        </div>
        <div className="plan-card">
          <h3>Car-Swap Offer</h3>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>
            Bring your car — swap it for land.
          </p>
          <ul>
            <li>We agree the car&apos;s value together</li>
            <li>Value counts towards your plot</li>
            <li>Pay any balance on the 50% plan</li>
            <li>Simple, transparent swap process</li>
          </ul>
        </div>
      </div>

      <div className="section" style={{ padding: '48px 0 0' }}>
        <div className="section-head">
          <p className="eyebrow">How the 50% plan works</p>
          <h2>From viewing to allocation</h2>
        </div>
        <div className="steps">
          <div className="step">
            <b>1</b>
            <h3>Choose your plot</h3>
            <p>Browse the land, book a free site viewing, and pick the plot that suits you.</p>
          </div>
          <div className="step">
            <b>2</b>
            <h3>Pay 50% — get allocated</h3>
            <p>Pay half the agreed price and the plot is marked out and allocated in your name.</p>
          </div>
          <div className="step">
            <b>3</b>
            <h3>6 months to complete</h3>
            <p>Spread the balance over six monthly installments while your documents are processed.</p>
          </div>
        </div>
      </div>

      <div className="faq-item" style={{ marginTop: 40 }}>
        <h3>What documents do I get?</h3>
        <p>
          Every plot comes with a site plan and an indenture. Bring them to a lawyer or surveyor
          you trust — we encourage you to verify everything before you pay.
        </p>
      </div>
      <div className="faq-item">
        <h3>Can I visit the land first?</h3>
        <p>
          Yes — site viewing is free. Book a viewing and we will show you the plot, the
          boundaries and the access road.
        </p>
      </div>
      <div className="faq-item">
        <h3>How does the car-swap work?</h3>
        <p>
          Bring your car, we inspect it and agree a value with you. That value counts towards
          the price of your plot, and any balance follows the 50% plan.
        </p>
      </div>

      <div style={{ marginTop: 32 }}>
        <Link href="/contact" className="btn btn-gold">
          Ask about a plan →
        </Link>{' '}
        <Link href="/land" className="btn btn-outline">
          Browse land →
        </Link>
      </div>
    </section>
  );
}
