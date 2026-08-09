import { ShieldCheck } from 'lucide-react';
import { navigate } from '@/lib/router';

const links: { key: 'home' | 'check' | 'simulator' | 'learn' | 'report'; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'check', label: 'Check Scam' },
  { key: 'simulator', label: 'Simulator' },
  { key: 'learn', label: 'Learn' },
  { key: 'report', label: 'Report Scam' },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-ink-100 bg-white">
      <div className="section py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-display font-extrabold text-ink-900">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-900 text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="text-lg">ScamShield</span>
            </div>
            <p className="mt-3 text-ink-500 text-sm leading-relaxed">
              Think Before You Click. AI-powered digital safety for everyone.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-ink-900">Navigate</h4>
            <ul className="mt-3 space-y-2">
              {links.map((l) => (
                <li key={l.key}>
                  <button
                    onClick={() => navigate(l.key)}
                    className="text-sm text-ink-600 hover:text-ink-900 transition"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-ink-900">Disclaimer</h4>
            <p className="mt-3 text-sm text-ink-500 leading-relaxed">
              ScamShield provides educational risk assessment and does not guarantee
              that a message is safe or fraudulent. Always verify through official
              channels.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-ink-400">
            © {new Date().getFullYear()} ScamShield. Built for a safer internet.
          </p>
          <p className="text-xs text-ink-400">Demo Mode — educational use only</p>
        </div>
      </div>
    </footer>
  );
}
