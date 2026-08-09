export type DemoExample = {
  key: string;
  label: string;
  type: 'message' | 'url';
  text: string;
};

export const demoExamples: DemoExample[] = [
  {
    key: 'fake-kyc',
    label: 'Fake KYC',
    type: 'message',
    text: 'URGENT: Dear Customer, your SBI account will be blocked today. Complete KYC immediately using the link below to avoid suspension. Forward this to your friends. http://sbi-kyc-verify.xyz/now',
  },
  {
    key: 'fake-job',
    label: 'Fake Job Offer',
    type: 'message',
    text: 'Congratulations! You have been selected for a part-time data entry job. Earn ₹2,500 per day working from home. Pay a ₹499 registration fee to start. Reply YES to apply.',
  },
  {
    key: 'prize-scam',
    label: 'Prize Scam',
    type: 'message',
    text: 'Congratulations! You have won ₹50,000 in the WhatsApp lucky draw. Pay a ₹999 processing fee to claim your prize. Offer expires today. Click to claim: http://wa-prize.live/t',
  },
  {
    key: 'delivery-scam',
    label: 'Delivery Scam',
    type: 'message',
    text: 'Your package is on hold due to incomplete address. Pay ₹35 customs fee to resume delivery: http://india-post-reschedule.top/pay',
  },
  {
    key: 'safe-message',
    label: 'Safe Message',
    type: 'message',
    text: 'Your delivery is delayed. Please reschedule your delivery from the official app or website. Track your order in the app for the latest update.',
  },
];

export const demoUrlExamples: DemoExample[] = [
  {
    key: 'suspicious-url',
    label: 'Suspicious URL',
    type: 'url',
    text: 'http://sbi-kyc-verify.xyz/now',
  },
  {
    key: 'shortened-url',
    label: 'Shortened Link',
    type: 'url',
    text: 'http://bit.ly/claim-prize-now',
  },
  {
    key: 'safe-url',
    label: 'Safe URL',
    type: 'url',
    text: 'https://www.example.org/about',
  },
];
