'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Wordmark from '../../components/Wordmark';
import { LOCATIONS } from '../../lib/data';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/land', label: 'Land for Sale' },
  { href: '/plans', label: 'Payment Plans' },
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <>
      <div className="demo-banner">
        <b>DEMO PREVIEW</b> — built by Nosyra Digital for Westrako Properties. All listings and
        posts on this site are samples, to be replaced with Westrako&apos;s real content.
      </div>
      <header className="site-header">
        <div className="nav-wrap">
          <Link href="/" className="brand" aria-label="Westrako Properties — home">
            <Wordmark />
          </Link>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? '✕ Close' : '☰ Menu'}
          </button>
          <nav className={`primary-nav${open ? ' open' : ''}`}>
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? 'nav-active' : ''}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/land" className="nav-cta" onClick={() => setOpen(false)}>
              View Land →
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Wordmark />
            <p>
              Registered land for sale across Greater Accra — with flexible payment plans, free
              site viewing and documents you can verify.
            </p>
          </div>
          <div className="footer-col">
            <h3>Land locations</h3>
            {LOCATIONS.map((loc) => (
              <Link key={loc} href={`/land?location=${encodeURIComponent(loc)}`}>
                {loc}
              </Link>
            ))}
          </div>
          <div className="footer-col">
            <h3>Company</h3>
            <Link href="/about">About Us</Link>
            <Link href="/plans">Payment Plans</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-col">
            <h3>Talk to us</h3>
            <a href="https://www.instagram.com/westrakoproperties/" target="_blank" rel="noreferrer">
              Instagram — @westrakoproperties
            </a>
            <Link href="/contact">Send an enquiry</Link>
            <span>Greater Accra, Ghana</span>
            <Link href="/admin">Staff login</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Westrako Properties Limited</span>
          <span>Demo preview — sample content</span>
        </div>
      </footer>
      <a
        className="float-chat ig"
        href="https://www.instagram.com/westrakoproperties/"
        target="_blank"
        rel="noreferrer"
      >
        💬 Chat on Instagram
      </a>
    </>
  );
}
