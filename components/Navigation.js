'use client';

import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '#fonctionnalites', label: 'Fonctionnalités' },
  { href: '#automation', label: 'Automations' },
  { href: '#workflow', label: 'Workflows' },
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#faq', label: 'FAQ' }
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="section" style={{ paddingTop: '2rem' }}>
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem'
        }}
      >
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700
            }}
          >
            N
          </span>
          <div>
            <strong style={{ fontSize: '1.1rem', letterSpacing: '0.04em' }}>NovaSocial</strong>
            <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Agent IA Facebook</div>
          </div>
        </Link>

        <button
          onClick={() => setOpen((prev) => !prev)}
          style={{
            display: 'none',
            background: 'rgba(15, 17, 34, 0.6)',
            padding: '0.75rem 1rem',
            borderRadius: '14px',
            border: '1px solid rgba(129, 140, 248, 0.3)'
          }}
          aria-expanded={open}
          aria-label="Ouvrir le menu"
          className="nav-toggle"
        >
          ☰
        </button>

        <ul
          className={`nav-links ${open ? 'open' : ''}`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            listStyle: 'none',
            margin: 0,
            padding: 0
          }}
        >
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ color: 'var(--muted)', fontWeight: 500 }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex-row" style={{ justifyContent: 'flex-end' }}>
          <a
            href="#contact"
            className="button"
            style={{
              background: 'linear-gradient(120deg, var(--secondary), var(--primary))'
            }}
          >
            Demander une démo
          </a>
        </div>
      </nav>

      <style jsx>{`
        @media (max-width: 900px) {
          .nav-toggle {
            display: inline-flex !important;
          }

          .nav-links {
            position: absolute;
            top: 75px;
            right: 1.5rem;
            padding: 1.5rem;
            background: rgba(8, 10, 24, 0.95);
            border-radius: 18px;
            border: 1px solid rgba(129, 140, 248, 0.3);
            flex-direction: column;
            align-items: flex-start;
            min-width: 220px;
            display: none;
          }

          .nav-links.open {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
}
