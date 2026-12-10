'use client';

import { useState } from 'react';
import { useStore } from '../../../lib/store';

export default function AdminSettingsPage() {
  const [data, update] = useStore();
  const [form, setForm] = useState(data.settings);
  const [saved, setSaved] = useState(false);

  return (
    <div>
      <div className="panel-head">
        <h2 style={{ fontFamily: 'var(--display)', fontSize: 20 }}>Contact settings</h2>
      </div>
      <div className="panel">
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>
          Add Westrako&apos;s real contact details here. The WhatsApp number activates the
          WhatsApp buttons across the site; the phone and email show on the contact page.
        </p>
        <div className="field">
          <label htmlFor="s-whatsapp">WhatsApp number (with country code, e.g. 233240000000)</label>
          <input
            id="s-whatsapp"
            value={form.whatsappNumber}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            placeholder="233XXXXXXXXX"
          />
        </div>
        <div className="form-row">
          <div className="field">
            <label htmlFor="s-phone">Phone (displayed)</label>
            <input id="s-phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="e.g. +233 24 000 0000" />
          </div>
          <div className="field">
            <label htmlFor="s-email">Email (displayed)</label>
            <input id="s-email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="e.g. info@westrakoproperties.com" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="s-instagram">Instagram URL</label>
          <input id="s-instagram" value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="s-office">Office / area (displayed)</label>
          <input id="s-office" value={form.office} onChange={(e) => setForm({ ...form, office: e.target.value })} />
        </div>
        <button
          className="btn btn-gold"
          onClick={() => {
            update({ ...data, settings: form });
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
          }}
        >
          Save settings
        </button>
        {saved && <p style={{ color: 'var(--ok)', fontSize: 13, marginTop: 10 }}>Saved. The public site now shows these details.</p>}
      </div>
    </div>
  );
}
