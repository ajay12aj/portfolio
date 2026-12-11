
function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-heading">
        <span className="section-tag">GET IN TOUCH</span>
        <h2>Let's Work <span>Together</span></h2>
        <p>Have a project or opportunity in mind? Let's connect.</p>
      </div>

      <div className="contact-card">
        <h3>Let's build something meaningful.</h3>
        <p>
          I'm interested in web development opportunities,
          internships and collaborative projects.
        </p>

        <a
          href="mailto:your-ajayvishwa7878@gmail.com"
          className="primary-btn"
        >
          Send Me an Email ↗
        </a>

        <div className="contact-links">
          <a href="https://github.com/ajay12aj" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/vishwakarma-aj-904989395/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
