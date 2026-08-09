import { useState } from 'react';
import { ShieldCheck, Menu, X } from 'lucide-react';
import { navigate, useRoute } from '@/lib/router';

type Route = 'home' | 'check' | 'simulator' | 'learn' | 'report' | 'dashboard';

const links: { key: Route; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'check', label: 'Check Scam' },
  { key: 'simulator', label: 'Simulator' },
  { key: 'learn', label: 'Learn' },
  { key: 'report', label: 'Report Scam' },
  { key: 'dashboard', label: 'Dashboard' },
];

export default function Navbar() {
  const route = useRoute();
  const [open, setOpen] = useState(false);

  const go = (r: Route) => {
    setOpen(false);
    navigate(r);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-ink-100">
      <nav className="section flex h-16 items-center justify-between">
        <button
          onClick={() => go('home')}
          className="flex items-center gap-2 font-display font-extrabold text-ink-900"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-900 text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span className="text-lg">ScamShield</span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.key}
              onClick={() => go(l.key)}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                route === l.key
                  ? 'bg-ink-900 text-white'
                  : 'text-ink-600 hover:text-ink-900 hover:bg-ink-100'
              }`}
            >
              {l.label}
            </button>
          ))}
          <button onClick={() => go('check')} className="btn-brand ml-2 px-4 py-2 text-sm">
            Check for Scam
          </button>
        </div>

        <button
          className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-ink-200 text-ink-700"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink-100 bg-white">
          <div className="section py-3 flex flex-col gap-1">
            {links.map((l) => (
              <button
                key={l.key}
                onClick={() => go(l.key)}
                className={`px-3 py-2.5 rounded-lg text-left text-sm font-semibold transition ${
                  route === l.key
                    ? 'bg-ink-900 text-white'
                    : 'text-ink-700 hover:bg-ink-100'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
