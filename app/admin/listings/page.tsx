'use client';

import { useState } from 'react';
import { LAND_IMAGES, LOCATIONS, type Listing, type ListingStatus } from '../../../lib/data';
import { useStore } from '../../../lib/store';

const EMPTY: Listing = {
  id: '',
  title: '',
  location: 'Shai Hills',
  size: '70 × 100 ft',
  type: 'Residential plot',
  status: 'Available',
  description: '',
  features: ['Registered land', 'Site plan & indenture', 'Free site viewing', 'Flexible payment plan'],
  image: LAND_IMAGES.fieldSunset,
};

const IMAGE_CHOICES: { label: string; url: string }[] = [
  { label: 'Field at sunset', url: LAND_IMAGES.fieldSunset },
  { label: 'Field road', url: LAND_IMAGES.fieldRoad },
  { label: 'Green field', url: LAND_IMAGES.fieldGreen },
  { label: 'Sunset field', url: LAND_IMAGES.sunsetField },
  { label: 'Country road', url: LAND_IMAGES.countryRoad },
  { label: 'Forest edge', url: LAND_IMAGES.forest },
  { label: 'Misty hills', url: LAND_IMAGES.mistyHills },
  { label: 'House', url: LAND_IMAGES.house },
];

export default function AdminListingsPage() {
  const [data, update] = useStore();
  const [editing, setEditing] = useState<Listing | null>(null);
  const [form, setForm] = useState<Listing>(EMPTY);

  const openNew = () => {
    setForm({ ...EMPTY, id: `plot-${Date.now()}` });
    setEditing(null);
  };

  const openEdit = (l: Listing) => {
    setForm({ ...l, features: [...l.features] });
    setEditing(l);
  };

  const save = () => {
    if (!form.title.trim()) return;
    const next = editing
      ? { ...data, listings: data.listings.map((l) => (l.id === form.id ? form : l)) }
      : { ...data, listings: [form, ...data.listings] };
    update(next);
    setForm(EMPTY);
    setEditing(null);
  };

  const remove = (id: string) => {
    if (!window.confirm('Delete this listing?')) return;
    update({ ...data, listings: data.listings.filter((l) => l.id !== id) });
  };

  return (
    <div>
      <div className="panel-head">
        <h2 style={{ fontFamily: 'var(--display)', fontSize: 20 }}>Land listings</h2>
        <button className="btn btn-gold btn-sm" onClick={openNew}>
          + Add listing
        </button>
      </div>

      <div className="panel">
        <div className="tbl-wrap">
          <table className="tbl">
            <thead>
              <tr>
                <th>Title</th>
                <th>Location</th>
                <th>Size</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.listings.map((l) => (
                <tr key={l.id}>
                  <td>
                    <b>{l.title}</b>
                    <br />
                    <span style={{ color: 'var(--muted)', fontSize: 12 }}>{l.type}</span>
                  </td>
                  <td>{l.location}</td>
                  <td>{l.size}</td>
                  <td>{l.status}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <button className="btn btn-outline btn-sm" onClick={() => openEdit(l)}>
                      Edit
                    </button>{' '}
                    <button className="btn btn-outline btn-sm" onClick={() => remove(l.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {(form.id !== '' || editing) && (
        <div className="modal-backdrop" onClick={() => { setForm(EMPTY); setEditing(null); }}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editing ? 'Edit listing' : 'Add listing'}</h2>
            <div className="field">
              <label htmlFor="f-title">Title</label>
              <input id="f-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Residential Plot — Shai Hills" />
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-location">Location</label>
                <select id="f-location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
                  {LOCATIONS.map((loc) => (
                    <option key={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="f-size">Size</label>
                <input id="f-size" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} placeholder="70 × 100 ft" />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label htmlFor="f-type">Type</label>
                <input id="f-type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="Residential plot" />
              </div>
              <div className="field">
                <label htmlFor="f-status">Status</label>
                <select id="f-status" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as ListingStatus })}>
                  <option>Available</option>
                  <option>Reserved</option>
                  <option>Sold</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-desc">Description</label>
              <textarea id="f-desc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="f-image">Photo</label>
              <select id="f-image" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })}>
                {IMAGE_CHOICES.map((c) => (
                  <option key={c.url} value={c.url}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>
                <input type="checkbox" checked={form.featured ?? false} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />{' '}
                Feature on the homepage
              </label>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-gold" onClick={save}>
                Save listing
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
