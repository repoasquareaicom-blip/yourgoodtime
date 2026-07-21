const timeline = [
  ['2016', 'Free', 'A beginning phase'],
  ['2017', 'Free', 'Family and duty'],
  ['2018', 'Free', 'Money lessons'],
  ['2019', 'Free', 'Direction change'],
  ['2020', 'Free', 'Pressure phase'],
  ['2021', 'Free', 'Recovery'],
  ['2022', 'Free', 'Opportunity'],
  ['2023', 'Free', 'Growth'],
  ['2024', 'Free', 'Decision year'],
  ['2025', 'Free', 'Recent past'],
  ['2026', '₹500', 'Current year'],
  ['2027', '₹500', 'Future year']
];

export default function TimelinePreview() {
  return (
    <section className="timeline-section section-wrap" id="timeline">
      <div className="section-heading centered">
        <p className="eyebrow dark-text">Timeline experience</p>
        <h2>Past is open. Future is unlocked one chapter at a time.</h2>
      </div>
      <div className="timeline-strip">
        {timeline.map(([year, badge, title], index) => (
          <article className={`timeline-node ${index > 9 ? 'future' : ''}`} key={year}>
            <span className="year">{year}</span>
            <strong>{title}</strong>
            <small>{badge}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
