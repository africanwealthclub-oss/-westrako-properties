'use client';

import { useStore } from '../../../lib/store';

export default function AdminEnquiriesPage() {
  const [data, update] = useStore();

  const markRead = (id: string) => {
    update({ ...data, enquiries: data.enquiries.map((e) => (e.id === id ? { ...e, read: true } : e)) });
  };

  const remove = (id: string) => {
    if (!window.confirm('Delete this enquiry?')) return;
    update({ ...data, enquiries: data.enquiries.filter((e) => e.id !== id) });
  };

  return (
    <div>
      <div className="panel-head">
        <h2 style={{ fontFamily: 'var(--display)', fontSize: 20 }}>Enquiries</h2>
        <span style={{ color: 'var(--muted)', fontSize: 12 }}>
          {data.enquiries.filter((e) => !e.read).length} unread
        </span>
      </div>
      <div className="panel">
        {data.enquiries.length === 0 ? (
          <p className="empty">
            No enquiries yet. When a visitor sends the contact form, it appears here with their
            name, phone and message.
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
                  <th>Message</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {data.enquiries.map((e) => (
                  <tr key={e.id} style={e.read ? undefined : { background: 'var(--gold-soft)' }}>
                    <td>{e.date}</td>
                    <td>{e.name}</td>
                    <td>{e.phone}</td>
                    <td>{e.plot || '—'}</td>
                    <td>{e.message || '—'}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>
                      {!e.read && (
                        <button className="btn btn-outline btn-sm" onClick={() => markRead(e.id)}>
                          Mark read
                        </button>
                      )}{' '}
                      <button className="btn btn-outline btn-sm" onClick={() => remove(e.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
