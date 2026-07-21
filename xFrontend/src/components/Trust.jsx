import { CreditCard, LockKeyhole, ShieldCheck, UserRound } from 'lucide-react';

const trust = [
  ['Private birth details', UserRound],
  ['Secure account access', LockKeyhole],
  ['Safe payment flow', CreditCard],
  ['Personal video library', ShieldCheck]
];

export default function Trust() {
  return (
    <section className="trust-band">
      {trust.map(([label, Icon]) => (
        <div className="trust-item" key={label}>
          <Icon size={21} />
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
