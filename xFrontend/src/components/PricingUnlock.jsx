import { BadgeIndianRupee, KeyRound, Sparkles } from 'lucide-react';

export default function PricingUnlock() {
  return (
    <section className="section pricing-section" id="future-unlock">
      <div className="pricing-copy">
        <p className="eyebrow">Future unlock</p>
        <h2>Do Not See Everything at Once. Unlock When You Are Ready.</h2>
        <p>
          The future stays paced and personal, so each paid chapter feels like a meaningful return
          to your own journey.
        </p>
      </div>
      <article className="price-card">
        <span className="icon-tile price-icon"><Sparkles size={24} /></span>
        <h3>Current Year Prediction Reading</h3>
        <div className="price"><BadgeIndianRupee size={30} />500</div>
        <p>Lifetime access inside login</p>
        <div className="price-lines">
          <span><KeyRound size={16} /> Future Year Reading: ₹500 per year</span>
          <span><KeyRound size={16} /> Parikaaram Guidance: ₹500</span>
        </div>
      </article>
    </section>
  );
}
