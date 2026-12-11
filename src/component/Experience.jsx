
const experiences = [
  {
    date: "2026",
    role: "Web Development Practice",
    company: "Self Learning",
    description:
      "Learning frontend and backend development through practical exercises, assignments and personal projects."
  },
  {
    date: "2026",
    role: "MERN Stack Development",
    company: "Learning & Projects",
    description:
      "Building skills in React, Node.js, Express.js and MongoDB by developing full-stack applications."
  }
];

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-heading">
        <span className="section-tag">MY JOURNEY</span>
        <h2>Learning & <span>Experience</span></h2>
        <p>My development journey so far.</p>
      </div>

      <div className="timeline">
        {experiences.map((item, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot"></div>

            <div className="timeline-card">
              <span className="timeline-date">{item.date}</span>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
