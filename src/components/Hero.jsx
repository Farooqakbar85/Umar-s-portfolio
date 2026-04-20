import "./Hero.css";

export default function Hero({ scrollTo }) {
  return (
    <div className="hero">
      <div className="hero-bg-pattern" />
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot" />
            Graduate Research Assistant · Oklahoma State University
          </div>

          <h1 className="hero-title">
            Geospatial Solutions<br />
            for <em>Water &amp; Agriculture</em>
          </h1>

          <p className="hero-desc">
            I am Muhammad Umar Akbar — a Ph.D. candidate integrating remote sensing, 
            machine learning, and hydrological modeling to advance water resource 
            management across Oklahoma, Texas, and the Irrigated Indus Basin.
          </p>

          <div className="hero-cta">
            <button className="btn-primary" onClick={() => scrollTo("research")}>
              Explore Research
            </button>
            <button className="btn-ghost" onClick={() => scrollTo("publications")}>
              Publications →
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">8+</span>
              <span className="stat-label">Publications</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">3</span>
              <span className="stat-label">Active Projects</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">IF 8.9</span>
              <span className="stat-label">Top Journal</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame">
            <img src="/profile.jpg" alt="Muhammad Umar Akbar" className="profile-img" 
              onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='flex'; }} />
            <div className="profile-placeholder" style={{display:'none'}}>
              <span>MUA</span>
            </div>
          </div>
          <div className="hero-card">
            <div className="card-icon">🌍</div>
            <div>
              <div className="card-title">Department of BAE</div>
              <div className="card-sub">Oklahoma State University</div>
            </div>
          </div>
          <div className="hero-card card-2">
            <div className="card-icon">🛰️</div>
            <div>
              <div className="card-title">Remote Sensing & GEE</div>
              <div className="card-sub">AI-Driven Analysis</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll" onClick={() => scrollTo("about")}>
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </div>
  );
}
