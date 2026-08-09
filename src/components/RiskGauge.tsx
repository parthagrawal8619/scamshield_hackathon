import { ShieldAlert, ShieldCheck, Shield, AlertTriangle } from 'lucide-react';
import type { RiskLevel } from '@/lib/analyzer';

export function riskMeta(level: RiskLevel) {
  switch (level) {
    case 'SAFE':
      return { color: '#16a34a', soft: '#dcfce7', label: 'SAFE', Icon: ShieldCheck };
    case 'SUSPICIOUS':
      return { color: '#d97706', soft: '#fef3c7', label: 'SUSPICIOUS', Icon: AlertTriangle };
    case 'HIGH RISK':
      return { color: '#ea580c', soft: '#ffedd5', label: 'HIGH RISK', Icon: Shield };
    case 'CRITICAL':
      return { color: '#dc2626', soft: '#fee2e2', label: 'CRITICAL RISK', Icon: ShieldAlert };
  }
}

export default function RiskGauge({
  score,
  level,
  animate = true,
}: {
  score: number;
  level: RiskLevel;
  animate?: boolean;
}) {
  const meta = riskMeta(level);
  const size = 168;
  const stroke = 14;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score));
  const offset = c - (pct / 100) * c;

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={meta.soft}
            strokeWidth={stroke}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={meta.color}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={animate ? offset : c}
            style={{
              transition: animate ? 'stroke-dashoffset 1.1s cubic-bezier(0.2,0.7,0.3,1)' : undefined,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display font-extrabold text-ink-900 text-4xl leading-none">
            {score}
          </span>
          <span className="text-xs text-ink-400 font-medium">/ 100</span>
        </div>
      </div>
      <div
        className="mt-3 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold"
        style={{ backgroundColor: meta.soft, color: meta.color }}
      >
        <meta.Icon className="h-4 w-4" />
        {meta.label}
      </div>
    </div>
  );
}
