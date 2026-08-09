import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Flag } from 'lucide-react';
import { submitReport } from '@/lib/api';
import { scamTypes } from '@/lib/scamTypes';
import PrivacyBanner from '@/components/PrivacyBanner';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ReportPage() {
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const submit = async () => {
    if (!category || !message.trim()) {
      setStatus('error');
      return;
    }
    setStatus('submitting');
    const ok = await submitReport({ category, message, url, description });
    setStatus(ok ? 'success' : 'error');
  };

  if (status === 'success') {
    return (
      <div className="section py-12">
        <div className="max-w-xl mx-auto card p-8 text-center animate-scale-in">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-green-100 text-green-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="mt-5 font-display font-extrabold text-ink-900 text-2xl">
            Report submitted
          </h2>
          <p className="mt-2 text-ink-600">
            Thank you for helping make the internet safer. Your report has been recorded
            and will help others recognize similar scams.
          </p>
          <button
            onClick={() => {
              setStatus('idle');
              setCategory('');
              setMessage('');
              setUrl('');
              setDescription('');
            }}
            className="btn-ghost mt-6"
          >
            Submit another report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="section py-10">
      <div className="max-w-xl mx-auto">
        <div className="text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-risk-criticalSoft text-risk-critical">
            <Flag className="h-6 w-6" />
          </div>
          <h1 className="mt-3 font-display font-extrabold text-ink-900 text-3xl">
            Report a Scam
          </h1>
          <p className="mt-2 text-ink-600">
            Help your community by reporting scam messages you receive. Do not include
            any real passwords, OTPs or card details.
          </p>
        </div>

        <div className="mt-6">
          <PrivacyBanner />
        </div>

        <div className="mt-6 card p-6 space-y-5">
          <div>
            <label className="label" htmlFor="cat">
              Scam Category
            </label>
            <select
              id="cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input"
            >
              <option value="">Select a category…</option>
              {scamTypes.map((s) => (
                <option key={s.key} value={s.name}>
                  {s.name}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="label" htmlFor="msg">
              Suspicious Message
            </label>
            <textarea
              id="msg"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder="Paste the suspicious message you received..."
              className="input resize-y"
            />
          </div>

          <div>
            <label className="label" htmlFor="url">
              Suspicious URL <span className="font-normal text-ink-400">(optional)</span>
            </label>
            <input
              id="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste suspicious URL (optional)"
              className="input"
            />
          </div>

          <div>
            <label className="label" htmlFor="desc">
              Description <span className="font-normal text-ink-400">(optional)</span>
            </label>
            <textarea
              id="desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Add any context about how you received this or what it asked for..."
              className="input resize-y"
            />
          </div>

          {status === 'error' && (
            <div className="flex items-start gap-2 rounded-lg bg-risk-criticalSoft text-risk-critical px-3 py-2 text-sm">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                Please select a category and enter a message. If the problem continues,
                try again in a moment.
              </span>
            </div>
          )}

          <button
            onClick={submit}
            disabled={status === 'submitting'}
            className="btn-brand w-full"
          >
            <Send className="h-4 w-4" />
            {status === 'submitting' ? 'Submitting…' : 'Submit Report'}
          </button>
        </div>
      </div>
    </div>
  );
}
