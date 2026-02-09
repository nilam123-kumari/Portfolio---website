import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero section-bg">
      <div className="container hero-inner fade-in">
        <div className="hero-content">
          <p className="hero-kicker">Web Developer</p>
          <h1 className="hero-title">Hi, I'm Nilam Kumari</h1>
          <p className="hero-sub">
            Computer Science student and aspiring Web Developer skilled in React, JavaScript,
            HTML, CSS, Node.js, and MongoDB. Actively seeking a web development role.
          </p>
          <div className="hero-actions">
            <a className="button" href="/Nilam_Kumari_Resume.pdf" download>Download Resume</a>
            <a className="button button-ghost" href="#projects">View Projects</a>
          </div>
        </div>
        <div className="hero-image card">
          <div className="hero-avatar" />
        </div>
      </div>
    </section>
  );
}
