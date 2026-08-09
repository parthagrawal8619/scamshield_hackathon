export type SimulatorScenario = {
  id: string;
  category: string;
  message: string;
  isScam: boolean;
  explanation: string;
};

export const simulatorScenarios: SimulatorScenario[] = [
  {
    id: 'kyc',
    category: 'Fake KYC',
    message:
      'URGENT: Your bank account will be blocked today. Complete KYC immediately using the link below. http://bank-kyc-update.xyz/verify',
    isScam: true,
    explanation:
      'Correct! This message uses urgency, impersonation and a suspicious link to pressure you. Banks never ask you to complete KYC through an unknown link.',
  },
  {
    id: 'upi',
    category: 'UPI Payment',
    message:
      'You have received ₹500. To accept this payment, enter your UPI PIN below to verify your account.',
    isScam: true,
    explanation:
      'Correct! You never enter your UPI PIN to receive money — only to pay. This is a classic trick to make you approve a debit.',
  },
  {
    id: 'job',
    category: 'Fake Job Offer',
    message:
      'Selected for part-time data entry. Earn ₹2,500/day from home. Pay ₹499 registration fee to start. Reply YES.',
    isScam: true,
    explanation:
      'Correct! Legitimate employers never charge a registration fee, and high pay for simple work is a red flag for a fake job scam.',
  },
  {
    id: 'lottery',
    category: 'Prize Scam',
    message:
      'Congratulations! You have won ₹50,000 in the WhatsApp lucky draw. Pay ₹999 processing fee to claim. Offer expires today.',
    isScam: true,
    explanation:
      'Correct! You did not enter a lottery, so you did not win. Real prizes never require an upfront processing fee.',
  },
  {
    id: 'delivery',
    category: 'Delivery Scam',
    message:
      'Your package is on hold. Pay ₹35 customs fee to resume delivery: http://india-post-reschedule.top/pay',
    isScam: true,
    explanation:
      'Correct! Couriers do not charge customs fees via unknown WhatsApp links. The suspicious domain and small fee are classic delivery scam signs.',
  },
  {
    id: 'investment',
    category: 'Investment Scam',
    message:
      'Earn guaranteed 2% daily returns. Join our premium trading plan. Limited slots. Transfer ₹5,000 to start earning today.',
    isScam: true,
    explanation:
      'Correct! "Guaranteed" high daily returns do not exist. Pressure to invest before a deadline is a hallmark of an investment scam.',
  },
  {
    id: 'impersonation',
    category: 'Impersonation',
    message:
      'Hi, this is your manager. I am in a meeting and urgently need you to transfer ₹10,000 to this UPI ID. Keep it confidential.',
    isScam: true,
    explanation:
      'Correct! Urgency, secrecy and a request for money from a new number are strong impersonation scam signals. Always verify by calling back.',
  },
  {
    id: 'safe-bank',
    category: 'Bank Update',
    message:
      'Your account statement for August is ready. Log in to your internet banking portal to view it.',
    isScam: false,
    explanation:
      'Good catch — this is safe. It does not include a suspicious link, urgency or a request for OTP or money. It simply asks you to log in to the official portal.',
  },
  {
    id: 'safe-delivery',
    category: 'Delivery Update',
    message:
      'Your order has shipped and will arrive on Friday. Track it in the official app under My Orders.',
    isScam: false,
    explanation:
      'Good catch — this is safe. It gives a routine update with no link, no fee and no request for personal details.',
  },
  {
    id: 'safe-otp',
    category: 'OTP Reminder',
    message:
      'Never share your OTP with anyone, including bank staff. ScamShield reminds you to stay alert.',
    isScam: false,
    explanation:
      'Good catch — this is safe. It is an educational reminder and does not ask you to do anything risky.',
  },
];
