'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const DEMO_EMAIL = 'demo@westrako.demo';
const DEMO_PASSWORD = 'westrako-demo';
const SESSION_KEY = 'westrako-admin-session';

const NAV = [
  { href: '/admin', label: 'Overview', icon: '▦' },
  { href: '/admin/listings', label: 'Listings', icon: '🗺' },
  { href: '/admin/enquiries', label: 'Enquiries', icon: '✉' },
  { href: '/admin/blog', label: 'Blog', icon: '✎' },
  { href: '/admin/settings', label: 'Settings', icon: '⚙' },
];

function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState(DEMO_EMAIL);
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const [error, setError] = useState('');
  return (
    <div className="login-wrap">
      <div className="login-card">
        <h1>Westrako Properties</h1>
        <p>Staff admin — demo login is pre-filled. This is a demo sign-in; replace it with real authentication before production.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim() === DEMO_EMAIL && password === DEMO_PASSWORD) {
              window.localStorage.setItem(SESSION_KEY, '1');
              onLogin();
            } else {
              setError('Wrong email or password for this demo.');
            }
          }}
        >
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          {error && <p style={{ color: '#A83226', fontSize: 13 }}>{error}</p>}
          <button className="btn btn-gold" type="submit" style={{ width: '100%' }}>
            Sign in →
          </button>
        </form>
        <p style={{ marginTop: 16, fontSize: 12 }}>
          Demo: {DEMO_EMAIL} / {DEMO_PASSWORD}
        </p>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [state, setState] = useState<'loading' | 'logged-out' | 'logged-in'>('loading');
  const pathname = usePathname();

  useEffect(() => {
    try {
      setState(window.localStorage.getItem(SESSION_KEY) === '1' ? 'logged-in' : 'logged-out');
    } catch {
      setState('logged-out');
    }
  }, []);

  if (state === 'loading') return <div className="login-wrap"><p style={{ color: '#fff' }}>Loading…</p></div>;
  if (state === 'logged-out') return <LoginForm onLogin={() => setState('logged-in')} />;

  const signOut = () => {
    try {
      window.localStorage.removeItem(SESSION_KEY);
    } catch {
      // ignore
    }
    setState('logged-out');
  };

  return (
    <div className="admin-shell">
      <nav className="admin-rail" aria-label="Admin menu">
        <Link href="/admin" className="rail-brand" title="Westrako Properties">
          <span className="rail-logo">W</span>
          <span className="rail-word">
            <span className="rail-word-name">Westrako Properties</span>
            <span className="rail-word-sub">Land sales</span>
          </span>
        </Link>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            className={`rail-item${pathname === item.href ? ' active' : ''}`}
          >
            {item.icon}
            <span className="rail-label">{item.label}</span>
          </Link>
        ))}
        <Link href="/" title="View live site" className="rail-item" style={{ marginTop: 'auto' }}>
          ↗
          <span className="rail-label">View live site</span>
        </Link>
        <a href="#" title="Sign out" className="rail-item" onClick={(e) => { e.preventDefault(); signOut(); }}>
          ⏻
          <span className="rail-label">Sign out</span>
        </a>
        <div className="rail-foot">Admin dashboard · Demo</div>
      </nav>
      <div className="admin-main">
        <div className="admin-head">
          <div>
            <h1>Westrako Properties</h1>
            <span>Admin dashboard — demo</span>
          </div>
          <Link href="/" className="btn btn-outline btn-sm">
            View live site ↗
          </Link>
        </div>
        <div className="admin-body">{children}</div>
      </div>
      <nav className="mobile-tabs" aria-label="Admin menu">
        {NAV.map((item) => (
          <Link key={item.href} href={item.href} className={pathname === item.href ? 'active' : ''}>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
