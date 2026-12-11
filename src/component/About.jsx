
function About() {
  return (
    <section className="section about" id="about">
      <div className="section-heading">
        <span className="section-tag">ABOUT ME</span>
        <h2>Turning Ideas Into <span>Digital Reality</span></h2>
        <p>A little introduction about me and what I do.</p>
      </div>

      <div className="about-content">
        <div className="about-card">
          <h3>Who Am I?</h3>
          <p>
            I'm Ajay, a passionate web development learner focused on
            building modern, responsive and user-friendly web applications.
            I enjoy solving problems and transforming ideas into practical
            digital experiences.
          </p>
          <p>
            Currently, I'm strengthening my skills in React, Node.js,
            Express.js and MongoDB while working on real-world projects.
          </p>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <span>01</span>
            <h4>Education</h4>
            <p>Bachelor of Computer Applications (BCA)</p>
          </div>

          <div className="detail-card">
            <span>02</span>
            <h4>Focus</h4>
            <p>Full Stack Web Development</p>
          </div>

          <div className="detail-card">
            <span>03</span>
            <h4>Based In</h4>
            <p>Surat, Gujarat, India</p>
          </div>

          <div className="detail-card">
            <span>04</span>
            <h4>Currently Learning</h4>
            <p>MERN Stack Development</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
