export type ScamType = {
  key: string;
  name: string;
  icon: string;
  howItWorks: string;
  warningSigns: string[];
  howToStaySafe: string[];
};

export const scamTypes: ScamType[] = [
  {
    key: 'kyc',
    name: 'KYC Scam',
    icon: 'BadgeCheck',
    howItWorks:
      'A message claims your bank, wallet or SIM will be blocked unless you complete KYC "immediately" through a link. The link opens a fake page that steals your details.',
    warningSigns: [
      'Urgent language about account suspension',
      'A link to "complete KYC"',
      'Asking for Aadhaar, PAN, OTP or card details',
      'Sender is not your bank\'s official number',
    ],
    howToStaySafe: [
      'Banks never ask you to complete KYC via a link in SMS or WhatsApp',
      'Use the official banking app or branch',
      'Never share OTP or KYC documents with unknown contacts',
    ],
  },
  {
    key: 'upi',
    name: 'UPI Scam',
    icon: 'Smartphone',
    howItWorks:
      'A stranger asks you to accept a UPI payment, or "verify" your account by entering a PIN on a collect request. Instead of receiving money, you approve a debit from your own account.',
    warningSigns: [
      'A request to "accept" money that asks for your UPI PIN',
      'Collect requests instead of payments',
      'Pressure to act fast during a sale or donation',
    ],
    howToStaySafe: [
      'You never enter your PIN to receive money — only to pay',
      'Decline unknown collect requests',
      'Check the name and amount before approving any payment',
    ],
  },
  {
    key: 'phishing',
    name: 'Phishing',
    icon: 'MailWarning',
    howItWorks:
      'Fake emails or messages pretend to be from a trusted brand and lure you to a lookalike website that captures your login or payment details.',
    warningSigns: [
      'Links that look almost like the real domain',
      'Generic greetings and urgent warnings',
      'Requests to "verify" your password or card',
    ],
    howToStaySafe: [
      'Type the official website address yourself instead of clicking links',
      'Check the sender\'s email address carefully',
      'Enable two-factor authentication on important accounts',
    ],
  },
  {
    key: 'job',
    name: 'Fake Job Scam',
    icon: 'Briefcase',
    howItWorks:
      'You are offered a high-paying work-from-home job and asked to pay a registration fee or complete tasks for a "commission" that never arrives.',
    warningSigns: [
      'High pay for very little work',
      'Upfront registration or training fees',
      'Communication only over WhatsApp or Telegram',
    ],
    howToStaySafe: [
      'Legitimate employers do not charge you to join',
      'Research the company and check official listings',
      'Never pay a fee to receive a salary or commission',
    ],
  },
  {
    key: 'delivery',
    name: 'Delivery Scam',
    icon: 'Package',
    howItWorks:
      'A message says your package is on hold and asks you to pay a small "customs fee" or update your address through a fake link.',
    warningSigns: [
      'A tiny fee to "release" a package you may not have ordered',
      'Links that are not the courier\'s official site',
      'Messages from unknown numbers',
    ],
    howToStaySafe: [
      'Track parcels only in the official courier app',
      'Couriers do not charge customs fees via WhatsApp links',
      'Ignore and report delivery messages from unknown senders',
    ],
  },
  {
    key: 'investment',
    name: 'Investment Scam',
    icon: 'TrendingUp',
    howItWorks:
      'A stranger promises guaranteed high returns from trading, crypto or an "investment plan" and asks you to deposit money to a personal account or app.',
    warningSigns: [
      'Guaranteed or "double your money" returns',
      'Pressure to invest before a deadline',
      'Contact only through chat apps',
    ],
    howToStaySafe: [
      'High returns with no risk do not exist',
      'Invest only through SEBI-registered platforms',
      'Never transfer money to an unknown UPI ID or account',
    ],
  },
  {
    key: 'lottery',
    name: 'Lottery Scam',
    icon: 'Gift',
    howItWorks:
      'You are told you won a lottery or prize you never entered, and must pay a "processing fee" or share details to claim it.',
    warningSigns: [
      'A prize for a contest you did not enter',
      'A fee to "release" your winnings',
      'Urgency to claim before it expires',
    ],
    howToStaySafe: [
      'If you did not enter, you did not win',
      'Real prizes never require an upfront fee',
      'Do not share personal documents with unknown senders',
    ],
  },
  {
    key: 'impersonation',
    name: 'Impersonation Scam',
    icon: 'UserX',
    howItWorks:
      'A scammer pretends to be a friend, family member, boss or official and asks for money or details, often claiming an emergency.',
    warningSigns: [
      'A sudden emergency request for money',
      'A new number claiming to be someone you know',
      'Requests for secrecy',
    ],
    howToStaySafe: [
      'Call the person back on their known number to verify',
      'Be suspicious of urgent, secret money requests',
      'Do not transfer money based on a chat message alone',
    ],
  },
];
