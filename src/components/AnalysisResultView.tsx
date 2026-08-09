import { ShieldAlert, CheckCircle2, Info, Gamepad2, ArrowRight } from 'lucide-react';
import type { AnalysisResult } from '@/lib/analyzer';
import RiskGauge, { riskMeta } from './RiskGauge';
import WarningCard from './WarningCard';
import { navigate } from '@/lib/router';

export default function AnalysisResultView({
  result,
  inputType,
}: {
  result: AnalysisResult;
  inputType: 'message' | 'url' | 'screenshot';
}) {
  const meta = riskMeta(result.risk_level);
  const isSafe = result.risk_level === 'SAFE';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Score hero */}
      <div className="card overflow-hidden">
        <div
          className="px-6 py-4 flex items-center gap-3"
          style={{ backgroundColor: meta.soft, color: meta.color }}
        >
          <meta.Icon className="h-5 w-5" />
          <span className="font-bold">ScamShield Analysis Result</span>
          <span className="ml-auto text-xs font-semibold uppercase tracking-wide">
            Demo Mode
          </span>
        </div>
        <div className="p-6 grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
          <RiskGauge score={result.risk_score} level={result.risk_level} />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="chip bg-ink-100 text-ink-700 capitalize">
                {inputType} analyzed
              </span>
              <span
                className="chip"
                style={{ backgroundColor: meta.soft, color: meta.color }}
              >
                {result.scam_type}
              </span>
            </div>
            <h3 className="mt-3 font-display font-extrabold text-2xl text-ink-900">
              {result.summary}
            </h3>
            <p className="mt-2 text-ink-600 leading-relaxed">
              {isSafe
                ? 'No significant scam indicators were found. Stay cautious, but this message appears routine.'
                : 'ScamShield detected patterns commonly used in scams. Review the warning signs below before taking any action.'}
            </p>
          </div>
        </div>
      </div>

      {/* Why flagged */}
      <div>
        <h3 className="font-display font-bold text-ink-900 text-lg mb-3">
          Why was this flagged?
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {result.red_flags.map((flag, i) => (
            <WarningCard key={flag.title} flag={flag} index={i} />
          ))}
        </div>
      </div>

      {/* Recommended action */}
      <div className="card p-6">
        <h3 className="font-display font-bold text-ink-900 text-lg">
          What should you do now?
        </h3>
        <ol className="mt-4 space-y-2.5">
          {result.recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-ink-700">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink-900 text-white text-xs font-bold">
                {i + 1}
              </span>
              <span className="pt-0.5">{rec}</span>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-risk-criticalSoft text-risk-critical px-4 py-3 text-sm font-semibold">
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
          <p>Never share OTPs, PINs, passwords or card details with anyone.</p>
        </div>

        {isSafe && (
          <div className="mt-3 flex items-start gap-3 rounded-xl bg-green-50 text-green-700 px-4 py-3 text-sm">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <p>This message appears safe. Continue to stay alert with any request for personal details.</p>
          </div>
        )}
      </div>

      {/* Simulator CTA */}
      {!isSafe && (
        <div className="card p-6 bg-gradient-to-br from-brand-50 to-white border-brand-200">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
              <Gamepad2 className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-bold text-ink-900 text-lg">
                Can you spot a scam?
              </h3>
              <p className="text-sm text-ink-600">
                Test your scam-detection skills with a quick interactive quiz.
              </p>
            </div>
            <button onClick={() => navigate('simulator')} className="btn-brand shrink-0">
              Try Simulator <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-xl bg-ink-50 border border-ink-100 px-4 py-3 text-xs text-ink-500">
        <Info className="h-4 w-4 shrink-0 mt-0.5" />
        <p>
          This is an educational risk assessment, not a guarantee. ScamShield never
          claims 100% certainty. Always verify through official channels.
        </p>
      </div>
    </div>
  );
}
