import { CreditCard, LockKeyhole, Share2, UserRound } from 'lucide-react';

const trustItems = [
  ['Private birth details', UserRound],
  ['Secure payment', CreditCard],
  ['Personal private access', LockKeyhole],
  ['No public sharing', Share2]
];

export default function TrustSection() {
  return (
    <section className="trust-section">
      {trustItems.map(([label, Icon]) => (
        <div className="trust-item" key={label}>
          <Icon size={21} />
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
