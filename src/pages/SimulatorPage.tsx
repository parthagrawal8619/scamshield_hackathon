import { useMemo, useState } from 'react';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronRight,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import { simulatorScenarios } from '@/lib/simulatorScenarios';

export default function SimulatorPage() {
  const [order] = useState(() => [...simulatorScenarios].sort(() => Math.random() - 0.5));
  const [idx, setIdx] = useState(0);
  const [choice, setChoice] = useState<'safe' | 'suspicious' | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const scenario = order[idx];
  const total = order.length;
  const progress = useMemo(() => ((idx + (choice ? 1 : 0)) / total) * 100, [idx, choice, total]);

  const choose = (c: 'safe' | 'suspicious') => {
    if (choice) return;
    setChoice(c);
    const correct = (c === 'suspicious') === scenario.isScam;
    if (correct) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= total) {
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setChoice(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setChoice(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const pct = Math.round((score / total) * 100);
    const tier =
      pct >= 80 ? { label: 'Scam Expert', color: 'text-green-600', bg: 'bg-green-50' }
      : pct >= 50 ? { label: 'Getting Sharper', color: 'text-amber-600', bg: 'bg-amber-50' }
      : { label: 'Keep Learning', color: 'text-risk-critical', bg: 'bg-risk-criticalSoft' };

    return (
      <div className="section py-12">
        <div className="max-w-xl mx-auto card p-8 text-center animate-scale-in">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-ink-900 text-white">
            <Trophy className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-display font-extrabold text-ink-900 text-2xl">
            Scam Awareness Score
          </h2>
          <p className="mt-2 font-display font-extrabold text-5xl text-ink-900">
            {score} <span className="text-2xl text-ink-400">/ {total}</span>
          </p>
          <span className={`mt-4 chip ${tier.bg} ${tier.color}`}>{tier.label}</span>
          <p className="mt-4 text-ink-600 text-sm leading-relaxed">
            {pct >= 80
              ? 'Excellent! You can spot most scam tactics. Share ScamShield with friends and family to help them stay safe too.'
              : pct >= 50
              ? 'Good start. Review the Learn page to recognize more warning signs and protect yourself.'
              : 'Scammers target everyone. Visit the Learn page to understand how common scams work and how to stay safe.'}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={restart} className="btn-brand">
              <RotateCcw className="h-4 w-4" /> Play again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const correct = choice !== null && (choice === 'suspicious') === scenario.isScam;

  return (
    <div className="section py-10">
      <div className="max-w-2xl mx-auto">
        <div className="text-center">
          <h1 className="font-display font-extrabold text-ink-900 text-3xl">
            Can You Spot The Scam?
          </h1>
          <p className="mt-2 text-ink-600">
            Read each message and decide: would you trust it? Learn as you play.
          </p>
        </div>

        {/* Progress */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-semibold text-ink-500">
            <span>Scenario {idx + 1} of {total}</span>
            <span>Score: {score}</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-ink-100 overflow-hidden">
            <div
              className="h-full bg-brand-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Scenario card */}
        <div className="mt-6 card p-6 animate-fade-up">
          <span className="chip bg-ink-100 text-ink-600">{scenario.category}</span>
          <div className="mt-4 rounded-xl bg-ink-50 border border-ink-100 p-4">
            <p className="text-ink-800 leading-relaxed whitespace-pre-line">
              {scenario.message}
            </p>
          </div>
          <p className="mt-4 font-semibold text-ink-900">Would you trust this message?</p>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              onClick={() => choose('safe')}
              disabled={!!choice}
              className={`btn justify-center py-3 transition ${
                choice === 'safe'
                  ? correct
                    ? 'bg-green-600 text-white'
                    : 'bg-risk-critical text-white'
                  : choice
                  ? 'bg-ink-50 text-ink-400 border border-ink-200'
                  : 'bg-white text-ink-800 border border-ink-200 hover:border-green-500 hover:text-green-700'
              }`}
            >
              <ShieldCheck className="h-4 w-4" /> Safe
            </button>
            <button
              onClick={() => choose('suspicious')}
              disabled={!!choice}
              className={`btn justify-center py-3 transition ${
                choice === 'suspicious'
                  ? correct
                    ? 'bg-green-600 text-white'
                    : 'bg-risk-critical text-white'
                  : choice
                  ? 'bg-ink-50 text-ink-400 border border-ink-200'
                  : 'bg-white text-ink-800 border border-ink-200 hover:border-risk-critical hover:text-risk-critical'
              }`}
            >
              <ShieldAlert className="h-4 w-4" /> Suspicious
            </button>
          </div>
        </div>

        {/* Feedback */}
        {choice && (
          <div className="mt-4 card p-5 animate-fade-up">
            <div className="flex items-center gap-2 font-bold">
              {correct ? (
                <span className="flex items-center gap-2 text-green-700">
                  <CheckCircle2 className="h-5 w-5" /> Correct!
                </span>
              ) : (
                <span className="flex items-center gap-2 text-risk-critical">
                  <XCircle className="h-5 w-5" /> Not quite.
                </span>
              )}
              <span className="ml-auto chip bg-ink-100 text-ink-600">
                This is {scenario.isScam ? 'a scam' : 'safe'}
              </span>
            </div>
            <p className="mt-3 text-sm text-ink-700 leading-relaxed">
              {scenario.explanation}
            </p>
            <button onClick={next} className="btn-primary mt-4 w-full">
              {idx + 1 >= total ? 'See your score' : 'Next scenario'}{' '}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
