import { BadgeIndianRupee, CheckCircle2 } from 'lucide-react';

export default function Pricing() {
  return (
    <section className="pricing-section section-wrap" id="pricing">
      <div className="section-copy">
        <p className="eyebrow dark-text">Simple unlock model</p>
        <h2>Free trust first. Paid future later.</h2>
        <p>Let the user test the past first. Once they believe the experience, future videos become natural unlocks.</p>
      </div>
      <div className="pricing-cards">
        <article className="price-card highlight">
          <span className="price-label">Free</span>
          <h3>Past 10 Years</h3>
          <p>Personal prediction video access after signup.</p>
          <strong>₹0</strong>
          <span><CheckCircle2 size={17} /> No payment required</span>
        </article>
        <article className="price-card">
          <span className="price-label">Paid</span>
          <h3>Future Year</h3>
          <p>Current and upcoming years unlock one by one.</p>
          <strong><BadgeIndianRupee size={28} />500</strong>
          <span><CheckCircle2 size={17} /> Per year prediction video</span>
        </article>
        <article className="price-card">
          <span className="price-label">Paid</span>
          <h3>Parikaaram</h3>
          <p>Personal remedy and temple guidance video.</p>
          <strong><BadgeIndianRupee size={28} />500</strong>
          <span><CheckCircle2 size={17} /> Separate video unlock</span>
        </article>
      </div>
    </section>
  );
}
