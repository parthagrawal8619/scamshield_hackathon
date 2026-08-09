import { useEffect, useState } from 'react';
import { ShieldCheck, ScanLine, FileSearch, Brain, AlertOctagon } from 'lucide-react';

const steps = [
  { Icon: ScanLine, text: 'Scanning message…' },
  { Icon: FileSearch, text: 'Checking suspicious patterns…' },
  { Icon: Brain, text: 'Analyzing language…' },
  { Icon: AlertOctagon, text: 'Checking risk indicators…' },
];

export default function LoadingAnalysis() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % steps.length), 700);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="card p-8 flex flex-col items-center text-center">
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-brand-500/20 animate-pulse-ring" />
        <div className="relative grid h-20 w-20 place-items-center rounded-full bg-ink-900 text-white">
          <ShieldCheck className="h-9 w-9 animate-pulse" />
        </div>
      </div>
      <h3 className="mt-6 font-display font-bold text-ink-900 text-lg">Analyzing with ScamShield</h3>
      <p className="mt-1 text-sm text-ink-500">Running pattern detection across multiple risk signals</p>

      <div className="mt-6 w-full max-w-sm space-y-2">
        {steps.map((s, i) => {
          const active = i === step;
          const done = i < step;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
                active
                  ? 'bg-brand-50 text-brand-700 scale-[1.02]'
                  : done
                  ? 'text-ink-400'
                  : 'text-ink-300'
              }`}
            >
              <s.Icon className={`h-4 w-4 ${active ? 'animate-pulse' : ''}`} />
              <span>{s.text}</span>
              {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse" />}
              {done && <span className="ml-auto text-xs text-ink-300">done</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
