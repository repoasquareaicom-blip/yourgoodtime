import { BellRing, CalendarClock, Library, WandSparkles } from 'lucide-react';

const items = [
  ['New year chapter', 'Every new year becomes a fresh video unlock.', CalendarClock],
  ['Saved video library', 'Users return to rewatch important life phase videos.', Library],
  ['Life phase reminders', 'Bring users back when a new period or signal starts.', BellRing],
  ['Parikaaram guidance', 'When life feels blocked, users can unlock remedy videos.', WandSparkles]
];

export default function ReturnJourney() {
  return (
    <section className="return-section section-wrap">
      <div className="section-copy narrow">
        <p className="eyebrow dark-text">Return visit strategy</p>
        <h2>Designed for repeat visits, not one-time reports.</h2>
        <p>The product should feel like a private OTT library for personal life predictions.</p>
      </div>
      <div className="feature-grid">
        {items.map(([title, text, Icon]) => (
          <article className="feature-card" key={title}>
            <span className="feature-icon"><Icon size={24} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
