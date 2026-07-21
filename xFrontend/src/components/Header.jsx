export default function Header() {
  const goToForm = () => document.getElementById("start")?.scrollIntoView({ behavior: "smooth" });

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Your Good Time home">
        <span className="brand-orb" />
        <span>Your Good Time</span>
      </a>
      <nav className="top-nav" aria-label="Main navigation">
        <a href="#why">Why it works</a>
        <a href="#start">Start</a>
        <a href="#privacy">Privacy</a>
      </nav>
      <button className="nav-cta" onClick={goToForm}>See My Past</button>
    </header>
  );
}
