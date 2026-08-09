import {
  Link2,
  Clock,
  UserX,
  KeyRound,
  Gift,
  Briefcase,
  TrendingUp,
  MailWarning,
  Smartphone,
  BadgeCheck,
  Package,
  AlertTriangle,
  Share2,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import type { RedFlag } from '@/lib/analyzer';

const iconMap: Record<string, typeof Link2> = {
  'Suspicious Link': Link2,
  'Unusual URL structure': Globe,
  'Suspicious domain extension': Globe,
  'Shortened / hidden link': Link2,
  'Brand impersonation in URL': ShieldAlert,
  'Login form link': Link2,
  'Deceptive domain': Globe,
  'Insecure connection': Globe,
  'Urgency Language': Clock,
  'Fear & Intimidation': AlertTriangle,
  'Fake KYC or Verification Request': BadgeCheck,
  'Payment or Money Request': Smartphone,
  'Unrealistic Reward': Gift,
  'Fake Job Offer': Briefcase,
  'Impersonation': UserX,
  'Forwarding Pressure': Share2,
  'Sensitive Information Request': KeyRound,
  'Generic Greeting': MailWarning,
  'Unusual Language': AlertTriangle,
  'No strong scam indicators': ShieldAlert,
  'Screenshot analysis (demo)': ShieldAlert,
};

const severityStyle: Record<RedFlag['severity'], { bg: string; text: string; label: string }> = {
  low: { bg: 'bg-ink-100', text: 'text-ink-600', label: 'Low' },
  medium: { bg: 'bg-amber-100', text: 'text-amber-700', label: 'Medium' },
  high: { bg: 'bg-orange-100', text: 'text-orange-700', label: 'High' },
  critical: { bg: 'bg-red-100', text: 'text-red-700', label: 'Critical' },
};

export default function WarningCard({ flag, index }: { flag: RedFlag; index: number }) {
  const Icon = iconMap[flag.title] ?? AlertTriangle;
  const sev = severityStyle[flag.severity];
  return (
    <div
      className="card p-5 animate-fade-up"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink-50 text-ink-700">
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h4 className="font-bold text-ink-900">{flag.title}</h4>
            <span className={`chip ${sev.bg} ${sev.text}`}>{sev.label} risk</span>
          </div>
          <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{flag.description}</p>
        </div>
      </div>
    </div>
  );
}
