import { useState } from 'react';
import {
  BadgeCheck,
  Smartphone,
  MailWarning,
  Briefcase,
  Package,
  TrendingUp,
  Gift,
  UserX,
  ChevronDown,
  AlertTriangle,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { scamTypes } from '@/lib/scamTypes';

const iconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  Smartphone,
  MailWarning,
  Briefcase,
  Package,
  TrendingUp,
  Gift,
  UserX,
};

export default function LearnPage() {
  const [open, setOpen] = useState<string | null>(scamTypes[0].key);

  return (
    <div className="section py-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h1 className="font-display font-extrabold text-ink-900 text-3xl">
            Learn About Scams
          </h1>
          <p className="mt-2 text-ink-600">
            Understand how common scams work, the warning signs to watch for, and how
            to stay safe.
          </p>
        </div>

        <div className="mt-8 grid gap-4">
          {scamTypes.map((s) => {
            const Icon = iconMap[s.icon] ?? AlertTriangle;
            const isOpen = open === s.key;
            return (
              <div key={s.key} className="card overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : s.key)}
                  className="w-full flex items-center gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-ink-900">{s.name}</h3>
                    <p className="text-sm text-ink-500 line-clamp-1">{s.howItWorks}</p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-ink-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 animate-fade-in">
                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="rounded-xl bg-ink-50 p-4">
                        <h4 className="text-sm font-bold text-ink-900">How it works</h4>
                        <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">
                          {s.howItWorks}
                        </p>
                      </div>
                      <div className="rounded-xl bg-amber-50 p-4">
                        <h4 className="flex items-center gap-1.5 text-sm font-bold text-amber-700">
                          <AlertTriangle className="h-4 w-4" /> Warning signs
                        </h4>
                        <ul className="mt-1.5 space-y-1.5">
                          {s.warningSigns.map((w) => (
                            <li key={w} className="text-sm text-amber-800 flex gap-2">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                              {w}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-xl bg-green-50 p-4">
                        <h4 className="flex items-center gap-1.5 text-sm font-bold text-green-700">
                          <ShieldCheck className="h-4 w-4" /> How to stay safe
                        </h4>
                        <ul className="mt-1.5 space-y-1.5">
                          {s.howToStaySafe.map((w) => (
                            <li key={w} className="text-sm text-green-800 flex gap-2">
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-600" />
                              {w}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
