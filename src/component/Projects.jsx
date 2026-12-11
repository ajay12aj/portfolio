
const projects = [
  {
    title: "Cafe-Cage",
    category: "MERN Stack Project",
    description:
      "A modern cafe website with product browsing, shopping experience and responsive user interface.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: ""
  },
  {
    title: "QueueLess",
    category: "Full Stack Application",
    description:
      "A queue management application concept designed to simplify customer waiting and service management.",
    tech: ["React", "Node.js", "MongoDB"],
    github: ""
  },
  {
    title: "Portfolio Website",
    category: "Frontend Project",
    description:
      "A personal portfolio website showcasing my skills, projects and development journey.",
    tech: ["React", "CSS", "JavaScript"],
    github: ""
  }
];

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <span className="section-tag">MY WORK</span>
        <h2>Featured <span>Projects</span></h2>
        <p>Some projects I've worked on and continue to improve.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={project.title}>
            <div className="project-top">
              <span>PROJECT 0{index + 1}</span>
              <span className="project-arrow">↗</span>
            </div>

            <span className="project-category">{project.category}</span>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tech">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <a href={project.github} target="_blank" rel="noreferrer">
              View Project on GitHub ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
