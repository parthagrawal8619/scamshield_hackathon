import { useRef, useState } from 'react';
import {
  MessageSquare,
  Link2,
  ImagePlus,
  Sparkles,
  Upload,
  AlertCircle,
  X,
} from 'lucide-react';
import { analyzeContent, type AnalysisResult } from '@/lib/analyzer';
import { saveAnalysis } from '@/lib/api';
import { demoExamples, demoUrlExamples } from '@/lib/demoExamples';
import LoadingAnalysis from '@/components/LoadingAnalysis';
import AnalysisResultView from '@/components/AnalysisResultView';
import PrivacyBanner from '@/components/PrivacyBanner';

type Tab = 'message' | 'url' | 'screenshot';

export default function CheckerPage() {
  const [tab, setTab] = useState<Tab>('message');
  const [text, setText] = useState('');
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const loadingTabRef = useRef<Tab>('message');

  const runAnalysis = async (content: string, type: Tab) => {
    setError('');
    if (type === 'screenshot' && !fileName) {
      setError('Please upload a screenshot first.');
      return;
    }
    if (type !== 'screenshot' && !content.trim()) {
      setError(type === 'url' ? 'Please enter a URL to check.' : 'Please paste a message to analyze.');
      return;
    }
    if (type === 'url') {
      try {
        new URL(content.startsWith('http') ? content : `https://${content}`);
      } catch {
        setError('That does not look like a valid URL. Try a full link like https://example.com');
        return;
      }
    }
    loadingTabRef.current = type;
    setLoading(true);
    setResult(null);
    setTimeout(async () => {
      if (loadingTabRef.current !== type) return;
      const r = analyzeContent({
        type,
        text: type === 'screenshot' ? fileName : content,
      });
      setResult(r);
      setLoading(false);
      await saveAnalysis({ type, text: content || fileName }, r);
    }, 1400);
  };

  const loadExample = (exText: string, exType: Tab) => {
    setTab(exType);
    setText(exText);
    setResult(null);
    setError('');
    setFileName('');
  };

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (PNG or JPG).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('That image is too large. Please upload an image under 5 MB.');
      return;
    }
    setFileName(file.name);
    setError('');
  };

  const tabs: { key: Tab; label: string; Icon: typeof MessageSquare }[] = [
    { key: 'message', label: 'Message', Icon: MessageSquare },
    { key: 'url', label: 'URL', Icon: Link2 },
    { key: 'screenshot', label: 'Screenshot', Icon: ImagePlus },
  ];

  const examples = tab === 'url' ? demoUrlExamples : demoExamples;

  return (
    <div className="section py-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <span className="chip bg-brand-50 text-brand-700">
            <Sparkles className="h-3.5 w-3.5" /> Demo Mode active
          </span>
          <h1 className="mt-3 font-display font-extrabold text-ink-900 text-3xl">
            Check a Message
          </h1>
          <p className="mt-2 text-ink-600">
            Paste a suspicious message, enter a link, or upload a screenshot. ScamShield
            analyzes it instantly.
          </p>
        </div>

        <div className="mt-6">
          <PrivacyBanner />
        </div>

        {/* Tabs */}
        <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl bg-ink-100 p-1.5">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => {
                setTab(t.key);
                setText('');
                setResult(null);
                setError('');
                setFileName('');
              }}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition ${
                tab === t.key
                  ? 'bg-white text-ink-900 shadow-soft'
                  : 'text-ink-500 hover:text-ink-700'
              }`}
            >
              <t.Icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Examples */}
        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-400 mb-2">
            Try an example
          </p>
          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button
                key={ex.key}
                onClick={() => loadExample(ex.text, ex.type)}
                className="chip bg-white border border-ink-200 text-ink-700 hover:border-brand-400 hover:text-brand-700 transition"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input area */}
        <div className="mt-5 card p-5">
          {tab === 'message' && (
            <>
              <label className="label" htmlFor="msg">
                Suspicious message
              </label>
              <textarea
                id="msg"
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={6}
                placeholder="Paste a suspicious SMS, WhatsApp message, email or payment request..."
                className="input resize-y"
              />
              <button
                onClick={() => runAnalysis(text, 'message')}
                disabled={loading}
                className="btn-brand mt-4 w-full"
              >
                Analyze with ScamShield
              </button>
            </>
          )}

          {tab === 'url' && (
            <>
              <label className="label" htmlFor="url">
                Suspicious URL
              </label>
              <input
                id="url"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste suspicious URL"
                className="input"
                onKeyDown={(e) => e.key === 'Enter' && runAnalysis(text, 'url')}
              />
              <button
                onClick={() => runAnalysis(text, 'url')}
                disabled={loading}
                className="btn-brand mt-4 w-full"
              >
                Check URL
              </button>
            </>
          )}

          {tab === 'screenshot' && (
            <>
              <label className="label">Screenshot</label>
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  const f = e.dataTransfer.files?.[0];
                  if (f) handleFile(f);
                }}
                onClick={() => !fileName && inputRef.current?.click()}
                className={`rounded-xl border-2 border-dashed p-8 text-center transition cursor-pointer ${
                  dragging
                    ? 'border-brand-500 bg-brand-50'
                    : 'border-ink-200 bg-ink-50'
                }`}
              >
                {fileName ? (
                  <div className="flex items-center justify-center gap-3">
                    <ImagePlus className="h-6 w-6 text-brand-600" />
                    <span className="font-medium text-ink-800">{fileName}</span>
                    <button
                      onClick={() => setFileName('')}
                      className="text-ink-400 hover:text-risk-critical"
                      aria-label="Remove file"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="mx-auto h-8 w-8 text-ink-400" />
                    <p className="mt-3 text-sm text-ink-600">
                      Upload a screenshot of the suspicious message
                    </p>
                    <p className="mt-1 text-xs text-ink-400">
                      Drag and drop or click to browse — PNG or JPG up to 5 MB
                    </p>
                  </>
                )}
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    inputRef.current?.click();
                  }}
                  className="btn-ghost mt-4 text-sm"
                >
                  Choose file
                </button>
              </div>
              <button
                onClick={() => runAnalysis('', 'screenshot')}
                disabled={loading}
                className="btn-brand mt-4 w-full"
              >
                Analyze Screenshot
              </button>
            </>
          )}

          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-risk-criticalSoft text-risk-critical px-3 py-2 text-sm">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Result / loading */}
        <div className="mt-6">
          {loading && <LoadingAnalysis />}
          {result && !loading && (
            <AnalysisResultView result={result} inputType={tab} />
          )}
        </div>
      </div>
    </div>
  );
}
