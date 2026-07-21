import { BellRing, CalendarPlus, Library, WandSparkles } from 'lucide-react';

const hooks = [
  {
    title: 'New Year Unlocks',
    description: 'Every new year becomes a new chapter to unlock.',
    icon: CalendarPlus
  },
  {
    title: 'Saved Reading Library',
    description: 'Return to your personal readings anytime from your account.',
    icon: Library
  },
  {
    title: 'Life Phase Alerts',
    description: 'Get notified when a new phase or important period starts.',
    icon: BellRing
  },
  {
    title: 'Parikaaram Guidance',
    description: 'When life feels blocked, unlock personalized remedy guidance.',
    icon: WandSparkles
  }
];

export default function ReturnHook() {
  return (
    <section className="section return-section">
      <div className="section-heading">
        <p className="eyebrow">Return journey</p>
        <h2>Your Timeline Keeps Calling You Back</h2>
      </div>
      <div className="hook-grid">
        {hooks.map(({ title, description, icon: Icon }) => (
          <article className="hook-card" key={title}>
            <span className="icon-tile"><Icon size={23} /></span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
