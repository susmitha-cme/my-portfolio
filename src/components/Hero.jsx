import './Hero.css';

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <span className="hero-tag">
          <span className="status-dot"></span>
          Available for opportunities
        </span>

        <p className="hero-greeting">Hello, I'm</p>

        <h1>
          Susmitha <span>Bojanapu</span>
        </h1>

        <h2>
          Aspiring Software Developer
        </h2>

        <p className="hero-description">
          I am a Computer Science student passionate about
          frontend development, Python and Artificial Intelligence.
          I enjoy building practical projects and turning ideas
          into useful digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="/Susmitha-Resume.pdf" className="primary-btn"
             target="_blank" rel="noreferrer">
            View Resume ↗
          </a>

          <a href="#projects" className="secondary-btn">
            Explore Projects →
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/susmitha-cme" target="_blank"
             rel="noreferrer">GitHub ↗</a>
          <a href="www.linkedin.com/in/susmithabojanapu

" target="_blank"
             rel="noreferrer">LinkedIn ↗</a>
        </div>
      </div>

      <div className="hero-image-container">
        <div className="hero-image-background"></div>

        <img
          src="/profile.jpg"
          alt="Susmitha - Software Developer"
          className="profile-image"
        />

        <div className="floating-card">
          <span>✦</span>
          <div>
            <strong>Creative Developer</strong>
            <small>Learning and building every day</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;