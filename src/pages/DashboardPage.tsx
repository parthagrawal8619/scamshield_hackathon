import { useEffect, useState } from 'react';
import {
  MessageSquare,
  ShieldAlert,
  Flag,
  Trophy,
  ArrowRight,
  Inbox,
} from 'lucide-react';
import { fetchDashboardStats, fetchRecentAnalyses } from '@/lib/api';
import type { StoredAnalysis } from '@/lib/analyzer';
import { riskMeta } from '@/components/RiskGauge';
import { navigate } from '@/lib/router';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    messagesAnalyzed: 0,
    highRisk: 0,
    scamsReported: 0,
  });
  const [recent, setRecent] = useState<StoredAnalysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [s, r] = await Promise.all([
        fetchDashboardStats(),
        fetchRecentAnalyses(5),
      ]);
      setStats(s);
      setRecent(r);
      setLoading(false);
    })();
  }, []);

  const cards = [
    { Icon: MessageSquare, label: 'Messages Analyzed', value: stats.messagesAnalyzed, color: 'text-brand-600', bg: 'bg-brand-50' },
    { Icon: ShieldAlert, label: 'High Risk Detected', value: stats.highRisk, color: 'text-risk-critical', bg: 'bg-risk-criticalSoft' },
    { Icon: Flag, label: 'Scams Reported', value: stats.scamsReported, color: 'text-amber-600', bg: 'bg-amber-50' },
    { Icon: Trophy, label: 'Awareness Score', value: '—', color: 'text-green-600', bg: 'bg-green-50' },
  ];

  return (
    <div className="section py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="font-display font-extrabold text-ink-900 text-3xl">
              Dashboard
            </h1>
            <p className="mt-2 text-ink-600">
              Your ScamShield activity and community safety insights.
            </p>
          </div>
          <button onClick={() => navigate('check')} className="btn-brand">
            New analysis <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <div key={c.label} className="card p-5">
              <div className={`grid h-11 w-11 place-items-center rounded-xl ${c.bg} ${c.color}`}>
                <c.Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 font-display font-extrabold text-3xl text-ink-900">
                {loading ? '—' : c.value}
              </p>
              <p className="mt-1 text-sm text-ink-500">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Recent analyses */}
        <div className="mt-10">
          <h2 className="font-display font-bold text-ink-900 text-lg">Recent analyses</h2>

          {loading ? (
            <div className="mt-4 space-y-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="card p-4 h-20 animate-pulse bg-ink-50" />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <div className="mt-4 card p-10 text-center">
              <Inbox className="mx-auto h-10 w-10 text-ink-300" />
              <p className="mt-3 text-ink-600 font-medium">No analyses yet</p>
              <p className="mt-1 text-sm text-ink-500">
                Run your first scam check to see results here.
              </p>
              <button onClick={() => navigate('check')} className="btn-brand mt-5">
                Check a message <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {recent.map((a) => {
                const meta = riskMeta(a.risk_level);
                return (
                  <div key={a.id} className="card p-4 flex items-center gap-4">
                    <div
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl"
                      style={{ backgroundColor: meta.soft, color: meta.color }}
                    >
                      <meta.Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-ink-900 truncate">
                        {a.scam_type}
                      </p>
                      <p className="text-sm text-ink-500 truncate">
                        {a.input_text || 'No text'}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display font-extrabold text-ink-900 text-lg">
                        {a.risk_score}/100
                      </p>
                      <p className="text-xs font-semibold" style={{ color: meta.color }}>
                        {a.risk_level}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
