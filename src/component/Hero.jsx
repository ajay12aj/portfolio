

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <span className="hero-tag">
          AVAILABLE FOR OPPORTUNITIES
        </span>

        <h1>
          Hi, I'm <span>Ajay</span>
          <br />
          Full Stack Developer
        </h1>

        <p>
          I build modern, responsive and user-friendly
          web applications using modern web technologies.
          I enjoy turning ideas into real-world digital products.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work ↗
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/ajay12aj" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a href="" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;
