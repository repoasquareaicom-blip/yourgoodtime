import { Lock, Play } from 'lucide-react';

const cards = [
  ['Past 10 Years', 'Free', 'Your complete past prediction video', false],
  ['2026 Prediction', '₹500', 'Current year prediction video', true],
  ['2027 Future', '₹500', 'Unlock when you are ready', true],
  ['Parikaaram', '₹500', 'Personal remedy video guidance', true]
];

export default function VideoLibrary() {
  return (
    <section className="library-section" id="library">
      <div className="library-inner">
        <div className="section-heading light-heading">
          <p className="eyebrow">Private library preview</p>
          <h2>Your prediction videos stay inside your account.</h2>
        </div>
        <div className="library-grid">
          {cards.map(([title, badge, text, locked]) => (
            <article className={`video-card ${locked ? 'is-locked' : ''}`} key={title}>
              <div className="video-poster">
                <span>{locked ? <Lock size={22} /> : <Play size={22} fill="currentColor" />}</span>
              </div>
              <div className="video-info">
                <small>{badge}</small>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
