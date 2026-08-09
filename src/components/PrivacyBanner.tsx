import { ShieldAlert } from 'lucide-react';

export default function PrivacyBanner() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
      <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
      <p>
        <span className="font-bold">Privacy notice:</span> Do not enter passwords, OTPs,
        PINs, card numbers or other highly sensitive information. ScamShield analyzes
        message text only — never share real credentials.
      </p>
    </div>
  );
}
