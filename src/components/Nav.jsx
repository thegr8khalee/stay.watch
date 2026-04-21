import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-base-100 border-b border-base-content/10">
      <div className="relative h-20 md:h-24 px-5 md:px-10 flex items-center">
        {/* LEFT */}
        <div className="flex-1 flex items-center gap-6 md:gap-8">
          <button
            onClick={() => setOpen(true)}
            className="rm-nav-link flex items-center gap-3"
            aria-label="Open menu"
          >
            <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
              <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" />
              <line x1="0" y1="6" x2="18" y2="6" stroke="currentColor" />
              <line x1="0" y1="11" x2="18" y2="11" stroke="currentColor" />
            </svg>
            <span className="hidden md:inline">Menu</span>
          </button>
          <NavLink to="/blog" className="rm-nav-link hidden md:inline-block">
            Journal
          </NavLink>
        </div>

        {/* CENTER LOGO */}
        <Link
          to="/"
          className="absolute left-1/2 -translate-x-1/2 font-display uppercase tracking-[0.3em] text-lg md:text-xl font-medium whitespace-nowrap"
        >
          STAY<span className="opacity-40">.</span>WATCH
        </Link>

        {/* RIGHT — reserved for layout balance */}
        <div className="flex-1" />
      </div>

      {/* FULL-SCREEN MENU OVERLAY */}
      {open && (
        <div className="fixed inset-0 z-50 bg-base-100 text-base-content">
          <div className="h-20 md:h-24 px-5 md:px-10 flex items-center justify-between border-b border-base-content/10">
            <Link to="/" onClick={() => setOpen(false)} className="font-display uppercase tracking-[0.3em] text-lg md:text-xl font-medium">
              STAY<span className="opacity-40">.</span>WATCH
            </Link>
            <button onClick={() => setOpen(false)} className="rm-nav-link">Close ×</button>
          </div>
          <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 grid md:grid-cols-2 gap-16">
            <div>
              <p className="eyebrow opacity-50 mb-8">The House</p>
              <ul className="space-y-6">
                {[
                  ['Home', '/'],
                  ['Collections', '/#collections'],
                  ['Technology', '/#technology'],
                  ['Craftsmanship', '/#craft'],
                  ['Journal', '/blog'],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      onClick={() => setOpen(false)}
                      className="font-display uppercase text-3xl md:text-5xl tracking-[0.04em] hover:italic hover:font-serif transition-all"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow opacity-50 mb-8">Collections</p>
              <ul className="space-y-4">
                {['Signature', 'Prestige', 'Maison', 'Aurum'].map((c) => (
                  <li key={c}>
                    <a
                      href="/#collections"
                      onClick={() => setOpen(false)}
                      className="font-display uppercase text-xl tracking-[0.12em] opacity-80 hover:opacity-100"
                    >
                      STAY {c}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="eyebrow opacity-50 mt-12 mb-4">Contact</p>
              <a href="mailto:appointments@stay.watch" className="rm-link">
                appointments@stay.watch →
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
