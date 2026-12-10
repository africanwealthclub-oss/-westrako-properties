'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { MAP_EMBED_URL } from '../../../lib/data';
import { addEnquiry, useStore } from '../../../lib/store';

function ContactInner() {
  const [data, update] = useStore();
  const searchParams = useSearchParams();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [plot, setPlot] = useState(searchParams.get('plot') ?? '');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const whatsapp = data.settings.whatsappNumber
    ? `https://wa.me/${data.settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Westrako Properties, I would like to enquire about your land.')}`
    : null;

  return (
    <section className="section">
      <div className="section-head">
        <p className="eyebrow">Contact</p>
        <h2>Talk to us about land</h2>
        <p>
          Send an enquiry, book a free site viewing, or ask about a payment plan. We will get
          back to you.
        </p>
      </div>

      <div className="detail-wrap" style={{ padding: 0 }}>
        <div>
          {sent ? (
            <div className="panel">
              <h2>Thank you, {name || 'friend'}.</h2>
              <p>
                Your enquiry has been received. We will contact you on {phone || 'your number'}{' '}
                shortly. You can also reach us on Instagram in the meantime.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim() || !phone.trim()) return;
                update(addEnquiry(data, { name: name.trim(), phone: phone.trim(), plot, message: message.trim() }));
                setSent(true);
              }}
            >
              <div className="form-row">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. Ama Mensah" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone / WhatsApp</label>
                  <input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="e.g. 024 000 0000" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="plot">Interested in (optional)</label>
                <input id="plot" value={plot} onChange={(e) => setPlot(e.target.value)} placeholder="e.g. Residential plot — Shai Hills" />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us what you are looking for — location, size, budget, or a site viewing date." />
              </div>
              <button className="btn btn-gold" type="submit">
                Send enquiry →
              </button>
              <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 12 }}>
                Demo: enquiries are stored in the admin dashboard on this device.
              </p>
            </form>
          )}

          <div style={{ marginTop: 36 }}>
            <h3 style={{ fontFamily: 'var(--display)' }}>Find us on the map</h3>
            <p style={{ color: 'var(--muted)', fontSize: 13 }}>
              Our land is across Greater Accra — Shai Hills, Dawhenya, Tsopoli, Afienya, Oyibi and
              Tema Community 25. Book a viewing and we will meet you at the site.
            </p>
            <iframe title="Map — Tema, Ghana" src={MAP_EMBED_URL} className="map-frame" loading="lazy" />
          </div>
        </div>

        <aside className="side-card">
          <h3>Reach us directly</h3>
          {whatsapp ? (
            <a href={whatsapp} target="_blank" rel="noreferrer" className="btn btn-gold" style={{ width: '100%', marginBottom: 10 }}>
              💬 WhatsApp us
            </a>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>
              WhatsApp chat opens once Westrako adds their WhatsApp number in the admin settings.
            </p>
          )}
          <a
            href={data.settings.instagram}
            target="_blank"
            rel="noreferrer"
            className="btn btn-green"
            style={{ width: '100%', marginBottom: 10 }}
          >
            Instagram — @westrakoproperties
          </a>
          <p style={{ color: 'var(--muted)', fontSize: 13 }}>
            {data.settings.phone ? (
              <>
                Phone: {data.settings.phone}
                <br />
              </>
            ) : null}
            {data.settings.email ? (
              <>
                Email: {data.settings.email}
                <br />
              </>
            ) : null}
            Office: {data.settings.office}
          </p>
          <div className="note">
            Phone and email will appear here once Westrako adds them in the admin settings.
          </div>
        </aside>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <Suspense>
      <ContactInner />
    </Suspense>
  );
}
