import {
  ShieldCheck,
  ShieldAlert,
  Link2,
  Clock,
  BadgeCheck,
  KeyRound,
  ArrowRight,
  ClipboardPaste,
  ScanSearch,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { navigate } from '@/lib/router';
import RiskGauge from '@/components/RiskGauge';

const detected = [
  { Icon: Link2, label: 'Suspicious Link' },
  { Icon: Clock, label: 'Urgency Language' },
  { Icon: BadgeCheck, label: 'Fake KYC Request' },
  { Icon: KeyRound, label: 'Sensitive Information Request' },
];

const steps = [
  {
    Icon: ClipboardPaste,
    title: 'Paste or upload',
    desc: 'Paste a suspicious SMS, WhatsApp message, email, enter a link, or upload a screenshot.',
  },
  {
    Icon: ScanSearch,
    title: 'ScamShield analyzes',
    desc: 'Our engine scans for urgency, impersonation, suspicious links and other scam patterns.',
  },
  {
    Icon: Lightbulb,
    title: 'Understand & act',
    desc: 'Get a risk score, see the warning signs, and follow clear recommended actions.',
  },
];

export default function LandingPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-60" />
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-brand-300/30 blur-3xl" />

        <div className="section relative pt-16 pb-20 grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="animate-fade-up">
            <span className="chip bg-brand-50 text-brand-700">
              <Sparkles className="h-3.5 w-3.5" /> AI-powered scam detection
            </span>
            <h1 className="mt-4 font-display font-extrabold text-ink-900 text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Think Before You Click.
            </h1>
            <p className="mt-5 text-lg text-ink-600 leading-relaxed max-w-xl">
              Detect suspicious messages, links and payment requests before they
              become a problem.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => navigate('check')} className="btn-brand text-base">
                Check for Scam <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => navigate('check')}
                className="btn-ghost text-base"
              >
                Try Demo
              </button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-ink-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-green-600" /> No login required
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-green-600" /> Works in Demo Mode
              </div>
            </div>
          </div>

          {/* Hero analysis card */}
          <div className="animate-scale-in">
            <div className="relative">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand-200/50 to-brand-400/20 blur-xl" />
              <div className="relative card p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-ink-900">
                    <ShieldAlert className="h-5 w-5 text-risk-critical" />
                    ScamShield Analysis
                  </div>
                  <span className="chip bg-ink-100 text-ink-500">Demo</span>
                </div>
                <div className="mt-5 flex flex-col items-center">
                  <RiskGauge score={92} level="CRITICAL" />
                </div>
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wide text-ink-400">
                    Detected
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {detected.map((d) => (
                      <div
                        key={d.label}
                        className="flex items-center gap-2 rounded-lg bg-ink-50 px-3 py-2 text-sm font-medium text-ink-700"
                      >
                        <d.Icon className="h-4 w-4 text-risk-critical" />
                        {d.label}
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate('check')}
                  className="btn-primary mt-5 w-full"
                >
                  Analyze Message <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display font-extrabold text-ink-900 text-3xl">
            How ScamShield Works
          </h2>
          <p className="mt-3 text-ink-600">
            Three simple steps from a suspicious message to a clear, safe decision.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="card-hover p-6 relative">
              <span className="absolute top-5 right-5 font-display font-extrabold text-5xl text-ink-100">
                {i + 1}
              </span>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <s.Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-bold text-ink-900 text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button onClick={() => navigate('check')} className="btn-brand text-base">
            Start checking <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Stats / trust strip */}
      <section className="section pb-16">
        <div className="card p-8 grid gap-6 sm:grid-cols-3 text-center">
          {[
            { stat: '8+', label: 'Scam types covered' },
            { stat: '10+', label: 'Risk signals analyzed' },
            { stat: '100%', label: 'Works offline in Demo Mode' },
          ].map((x) => (
            <div key={x.label}>
              <p className="font-display font-extrabold text-3xl text-ink-900">{x.stat}</p>
              <p className="mt-1 text-sm text-ink-500">{x.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
