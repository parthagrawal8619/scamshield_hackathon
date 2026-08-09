export type RiskLevel = 'SAFE' | 'SUSPICIOUS' | 'HIGH RISK' | 'CRITICAL';

export type RedFlag = {
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
};

export type AnalysisInput = {
  type: 'message' | 'url' | 'screenshot';
  text: string;
};

export type AnalysisResult = {
  risk_score: number;
  risk_level: RiskLevel;
  scam_type: string;
  summary: string;
  red_flags: RedFlag[];
  recommendations: string[];
};

export type StoredAnalysis = AnalysisResult & {
  id: string;
  input_type: string;
  input_text: string;
  created_at: string;
};

export function levelFromScore(score: number): RiskLevel {
  if (score <= 30) return 'SAFE';
  if (score <= 60) return 'SUSPICIOUS';
  if (score <= 80) return 'HIGH RISK';
  return 'CRITICAL';
}

const URGENCY = [
  'urgent', 'immediately', 'right now', 'today', 'within 24 hours',
  'last warning', 'final notice', 'act now', 'before it expires',
  'account will be blocked', 'will be blocked', 'will be closed',
  'suspend', 'suspended', 'deactivate', 'deactivated', 'last chance',
  'expires', 'deadline', 'limited time', 'hurry',
];

const FEAR = [
  'legal action', 'police', 'arrest', 'fir', 'court', 'lawsuit',
  'fine', 'penalty', 'penalized', 'criminal', 'action will be taken',
  'consequences', 'your account will be', 'your number will be blocked',
  'your sim will be blocked', 'your number is under', 'your aadhaar',
];

const MONEY = [
  'pay', 'payment', 'fee', 'processing fee', 'charges', 'registration',
  'rs.', '₹', 'inr', 'transfer', 'send money', 'deposit', 'refund',
  'wallet', 'upi', 'gpay', 'phonepe', 'paytm', 'bank transfer',
  'clearance fee', 'customs fee', 'delivery fee', 'release fee',
];

const REWARD = [
  'won', 'winner', 'congratulations', 'prize', 'lottery', 'lucky draw',
  'gift', 'reward', 'selected for', 'you have been chosen',
  'free', 'guaranteed return', 'double your', 'earn daily',
  'work from home', 'earn money', 'passive income', 'investment plan',
  'trading', 'crypto', 'forex', 'high returns', 'low risk high',
];

const KYC = [
  'kyc', 'know your customer', 'update kyc', 'complete kyc',
  'verify your account', 'account verification', 're-verify',
  'pan', 'aadhaar', 'otp', 'pin', 'cvv', 'card details',
  'password', 'login credentials', 'reset password', 'confirm your',
];

const IMPERSONATION = [
  'sbi', 'hdfc', 'icici', 'axis bank', 'rbi', 'reserve bank',
  'income tax', 'gst', 'customs', 'post office', 'india post',
  'airtel', 'jio', 'bsnl', 'vodafone', 'vi ', 'telecom',
  'amazon', 'flipkart', 'myntra', 'snapdeal', 'delivery',
  'fedex', 'dtdc', 'bluedart', 'delhivery', 'ekart',
  'whatsapp', 'facebook', 'instagram', 'google',
  'customer care', 'support team', 'verification team',
  'government', 'ministry', 'official',
];

const JOB = [
  'job', 'job offer', 'work from home', 'data entry', 'typing job',
  'part time job', 'salary', 'per day', 'joining letter',
  'hired', 'selected candidate', 'task', 'assignment', 'commission',
];

const LINK = [
  'http://', 'https://', 'www.', '.com', '.in', '.net', '.xyz', '.top',
  '.click', '.live', '.buzz', '.tk', '.ml', '.ga', '.cf', '.gq',
  'bit.ly', 'tinyurl', 'shorturl', 't.me', 'wa.me',
];

const SOCIAL = [
  'forward this', 'share this', 'send to', 'forward to', 'share with',
  'your friends', 'your family', 'whatsapp groups',
];

function has(text: string, words: string[]): boolean {
  const t = text.toLowerCase();
  return words.some((w) => t.includes(w));
}

function countMatches(text: string, words: string[]): number {
  const t = text.toLowerCase();
  return words.reduce((n, w) => (t.includes(w) ? n + 1 : n), 0);
}

function looksLikeUrl(input: string): boolean {
  const t = input.trim().toLowerCase();
  return /^(https?:\/\/|www\.|[a-z0-9-]+\.[a-z]{2,})/.test(t) || t.split(/\s+/).length <= 3;
}

function urlHeuristics(url: string): { flags: RedFlag[]; score: number } {
  const flags: RedFlag[] = [];
  let score = 0;
  const t = url.toLowerCase();

  if (!/\.[a-z]{2,}/.test(t)) {
    flags.push({
      title: 'Unusual URL structure',
      description: 'This link does not look like a standard website address and may be disguised.',
      severity: 'high',
    });
    score += 18;
  }
  if (/\.(xyz|top|click|live|buzz|tk|ml|ga|cf|gq|cyou|rest|work|date|loan|men|review)$/i.test(t)) {
    flags.push({
      title: 'Suspicious domain extension',
      description: 'The domain ends in an extension commonly abused by scam sites to look like a real brand.',
      severity: 'high',
    });
    score += 20;
  }
  if (/bit\.ly|tinyurl|shorturl|t\.me|wa\.me|cutt\.ly|is\.gd/.test(t)) {
    flags.push({
      title: 'Shortened / hidden link',
      description: 'Shortened links hide the real destination. Scammers use them to disguise phishing pages.',
      severity: 'high',
    });
    score += 18;
  }
  const parts = t.replace(/^https?:\/\//, '').split('/')[0].split('.');
  const brandy = parts.find((p) => ['sbi', 'hdfc', 'icici', 'axis', 'rbi', 'amazon', 'flipkart', 'paytm', 'phonepe', 'airtel', 'jio'].includes(p));
  if (brandy && parts.length > 2) {
    flags.push({
      title: 'Brand impersonation in URL',
      description: `The domain mentions "${brandy}" but is not the official site. Scammers add brand names to subdomains to look legitimate.`,
      severity: 'critical',
    });
    score += 24;
  }
  if (/@/.test(t)) {
    flags.push({
      title: 'Login form link',
      description: 'The URL contains an @ symbol, a common trick to hide the real destination in a link.',
      severity: 'high',
    });
    score += 14;
  }
  if (/-{2,}/.test(t) || /\d{5,}/.test(t)) {
    flags.push({
      title: 'Deceptive domain',
      description: 'The domain contains extra dashes or long numbers, a pattern often used to mimic real brands.',
      severity: 'medium',
    });
    score += 10;
  }
  if (!t.startsWith('https://')) {
    flags.push({
      title: 'Insecure connection',
      description: 'The link does not use HTTPS. Legitimate sites handling personal data encrypt the connection.',
      severity: 'low',
    });
    score += 6;
  }
  if (flags.length === 0) {
    flags.push({
      title: 'No strong scam indicators',
      description: 'No major scam patterns were detected in this link, but always verify the destination before logging in.',
      severity: 'low',
    });
  }
  return { flags, score };
}

export function analyzeContent(input: AnalysisInput): AnalysisResult {
  const text = input.text.trim();
  const flags: RedFlag[] = [];
  let score = 0;
  let scamType = 'Unknown';

  if (input.type === 'url' || (input.type === 'message' && looksLikeUrl(text) && text.length < 120)) {
    const u = urlHeuristics(text);
    flags.push(...u.flags);
    score += u.score;
    scamType = 'Suspicious Link / Phishing';
  }

  if (input.type === 'screenshot') {
    score += 12;
    flags.push({
      title: 'Screenshot analysis (demo)',
      description: 'In Demo Mode, screenshot analysis runs on the file name and basic signals. For full OCR, connect an AI vision provider.',
      severity: 'low',
    });
  }

  if (has(text, URGENCY)) {
    flags.push({
      title: 'Urgency Language',
      description: 'The message creates pressure by threatening immediate account suspension or a fast deadline. Real organizations rarely demand instant action.',
      severity: 'high',
    });
    score += 16;
  }
  if (has(text, FEAR)) {
    flags.push({
      title: 'Fear & Intimidation',
      description: 'The message threatens legal action, arrest or penalties to scare you into acting without thinking.',
      severity: 'critical',
    });
    score += 18;
  }
  if (has(text, KYC)) {
    flags.push({
      title: 'Fake KYC or Verification Request',
      description: 'Banks never ask you to complete KYC through an unknown link. This is a common phishing pattern.',
      severity: 'critical',
    });
    score += 18;
    scamType = 'Phishing / Fake KYC';
  }
  if (has(text, MONEY)) {
    flags.push({
      title: 'Payment or Money Request',
      description: 'The message asks you to pay a fee, transfer money or share payment details. Be cautious of any unsolicited payment request.',
      severity: 'high',
    });
    score += 14;
    if (!scamType.includes('Phishing')) scamType = 'Payment / Financial Scam';
  }
  if (has(text, REWARD)) {
    flags.push({
      title: 'Unrealistic Reward',
      description: 'You are told you won a prize, lottery or guaranteed return. If you did not enter, you did not win.',
      severity: 'critical',
    });
    score += 18;
    if (has(text, ['job', 'work from home', 'salary', 'earn'])) {
      scamType = 'Fake Job / Investment Scam';
    } else {
      scamType = 'Prize / Lottery Scam';
    }
  }
  if (has(text, JOB)) {
    flags.push({
      title: 'Fake Job Offer',
      description: 'The message promises easy work and high pay. Legitimate employers do not ask for fees or personal details over chat.',
      severity: 'high',
    });
    score += 12;
    scamType = 'Fake Job Scam';
  }
  if (has(text, IMPERSONATION)) {
    flags.push({
      title: 'Impersonation',
      description: 'The sender appears to be pretending to represent a trusted bank, brand or government organization.',
      severity: 'high',
    });
    score += 12;
    if (!scamType || scamType === 'Unknown') scamType = 'Impersonation Scam';
  }
  if (has(text, LINK)) {
    const linkCount = countMatches(text, LINK);
    flags.push({
      title: 'Suspicious Link',
      description: 'The message contains a link that may redirect you to an untrusted website designed to steal information.',
      severity: 'high',
    });
    score += Math.min(6 + linkCount * 4, 18);
  }
  if (has(text, SOCIAL)) {
    flags.push({
      title: 'Forwarding Pressure',
      description: 'The message asks you to forward it to others. Scam messages spread by pushing people to share them widely.',
      severity: 'medium',
    });
    score += 8;
  }
  if (/otp|pin|password|cvv|card details|aadhaar|pan/i.test(text)) {
    flags.push({
      title: 'Sensitive Information Request',
      description: 'The message may be attempting to obtain confidential information such as OTP, PIN or card details.',
      severity: 'critical',
    });
    score += 16;
  }
  if (/dear customer|dear user|valued customer|hello sir|hello madam/i.test(text)) {
    flags.push({
      title: 'Generic Greeting',
      description: 'The message uses a vague greeting instead of your name, a common sign of mass-sent scam messages.',
      severity: 'low',
    });
    score += 6;
  }
  if (/grammar|speling|recieve|seperate|untill|kindly do the needful/i.test(text) || /kindly/i.test(text) && has(text, URGENCY)) {
    flags.push({
      title: 'Unusual Language',
      description: 'The wording is awkward or uses phrases common in scam templates, not in genuine messages.',
      severity: 'low',
    });
    score += 5;
  }

  if (flags.length === 0) {
    flags.push({
      title: 'No strong scam indicators',
      description: 'No major scam patterns were detected. Stay alert, but this message looks like a normal update.',
      severity: 'low',
    });
  }

  const deduped: RedFlag[] = [];
  for (const f of flags) {
    if (!deduped.some((d) => d.title === f.title)) deduped.push(f);
  }

  const finalScore = Math.max(4, Math.min(99, Math.round(score)));
  const level = levelFromScore(finalScore);

  if (scamType === 'Unknown') {
    scamType = level === 'SAFE' ? 'No scam detected' : 'Suspicious Message';
  }

  const summary = makeSummary(level, scamType);
  const recommendations = makeRecommendations(level, deduped);

  return {
    risk_score: finalScore,
    risk_level: level,
    scam_type: scamType,
    summary,
    red_flags: deduped,
    recommendations,
  };
}

function makeSummary(level: RiskLevel, scamType: string): string {
  switch (level) {
    case 'SAFE':
      return 'No significant scam indicators detected. This looks like a routine message.';
    case 'SUSPICIOUS':
      return `Suspicious patterns detected. This may be a ${scamType.toLowerCase()}. Review the warning signs before acting.`;
    case 'HIGH RISK':
      return `High-risk indicators detected. This is likely a ${scamType.toLowerCase()}. Do not share any information.`;
    case 'CRITICAL':
      return `Potential scam detected. Strong indicators of a ${scamType.toLowerCase()} were found. Do not act on this message.`;
  }
}

function makeRecommendations(level: RiskLevel, flags: RedFlag[]): string[] {
  const recs: string[] = [];
  if (level !== 'SAFE') {
    recs.push('Do not click any suspicious link in the message.');
    recs.push('Do not share OTP, PIN, password or card details with anyone.');
  }
  if (flags.some((f) => f.title.includes('Payment') || f.title.includes('Money'))) {
    recs.push('Do not send money because of pressure, threats or a promised reward.');
  }
  if (flags.some((f) => f.title.includes('KYC') || f.title.includes('Impersonation'))) {
    recs.push('Verify through the organization\'s official website or app — never the link in the message.');
    recs.push('Contact the organization using an official phone number or email from their website.');
  }
  if (level === 'SAFE') {
    recs.push('No action needed. Stay cautious with any message asking for personal details.');
  }
  recs.push('Report the message to your bank or the National Cyber Crime portal if you suspect fraud.');
  return Array.from(new Set(recs));
}
