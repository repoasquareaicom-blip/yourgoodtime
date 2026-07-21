const rotatingLines = [
  "What patterns shaped your important life moments?",
  "Which turning points changed your direction?",
  "Can your birth details reflect your real experiences?",
  "Begin with your past. Then decide for yourself."
];

const stars = Array.from({ length: 86 }, (_, index) => ({
  id: index,
  left: `${(index * 47 + 13) % 100}%`,
  top: `${(index * 29 + 7) % 100}%`,
  size: `${1 + ((index * 11) % 4) * 0.45}px`,
  delay: `${-((index * 19) % 90) / 10}s`,
  duration: `${4 + ((index * 17) % 60) / 10}s`
}));

export default function Hero() {
  const goToForm = () => document.getElementById("start")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="hero-section">
      <div className="astro-stage" aria-hidden="true">
        <span className="planet planet-one" />
        <span className="planet planet-two" />
        <span className="planet planet-three" />
        <span className="planet planet-four" />
        <span className="planet planet-five" />
        <span className="orbit orbit-one" />
        <span className="orbit orbit-two" />
        <span className="light-traverse light-one" />
        <span className="light-traverse light-two" />
        <span className="light-traverse light-three" />
        <span className="nebula nebula-orange" />
        <span className="nebula nebula-blue" />
        <div className="star-field">
          {stars.map((star) => (
            <i
              key={star.id}
              className="star"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                animationDelay: star.delay,
                animationDuration: star.duration
              }}
            />
          ))}
        </div>
      </div>

      <div className="hero-content">
        <p className="hero-kicker">Personal past reading starts free</p>
        <h1>Do you want to review your past?</h1>
        <div className="hero-line-rotator" aria-live="polite">
          {rotatingLines.map((line) => <span key={line}>{line}</span>)}
        </div>
        <p className="hero-subtitle">
          Enter your birth details and begin with a private reading of your past. No payment required to start.
        </p>
        <div className="hero-actions">
          <button className="primary-action" onClick={goToForm}>See My Past</button>
          <a className="secondary-action" href="#why">How it works</a>
        </div>
      </div>
    </section>
  );
}
