
const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Responsive Design"]
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs"]
  },
  {
    title: "Database",
    skills: ["MongoDB", "MySQL"]
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Postman", "npm"]
  }
];

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <span className="section-tag">MY EXPERTISE</span>
        <h2>Skills & <span>Technologies</span></h2>
        <p>Technologies I'm learning and using to build applications.</p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-card" key={group.title}>
            <span className="skill-number">0{index + 1}</span>
            <h3>{group.title}</h3>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
