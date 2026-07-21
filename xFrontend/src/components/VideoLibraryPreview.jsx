import { Lock, Play, Sparkles } from 'lucide-react';

const shelves = [
  ['Past Years', 'Free and playable', '2016-2025', false],
  ['Current Year', 'Preview available', '2026 preview', false],
  ['Future Years', 'Locked', '2027 onward', true],
  ['Parikaaram', 'Locked', 'Remedy guidance', true]
];

export default function VideoLibraryPreview() {
  return (
    <section className="section library-section" id="library">
      <div className="section-heading align-left">
        <p className="eyebrow">Personal private library</p>
        <h2>Your Past Check and Future Shelf</h2>
      </div>
      <div className="library-grid">
        {shelves.map(([title, status, detail, locked]) => (
          <article className={`library-card ${locked ? 'library-locked' : ''}`} key={title}>
            <div className="library-poster">
              <span className="poster-icon">
                {locked ? <Lock size={21} /> : <Play size={21} fill="currentColor" />}
              </span>
              <span className="poster-status">{status}</span>
            </div>
            <div className="library-info">
              <span><Sparkles size={14} /> {detail}</span>
              <h3>{title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
