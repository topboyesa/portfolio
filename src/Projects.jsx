const projects = [
  {
    name: "StageDoor",
    description: "A ticketing platform with M-Pesa Daraja integration for event and ticket sales.",
    tech: "PHP",
    link: "https://github.com/topboyesa/stagedoor",
  },
  {
    name: "BMC",
    description: "A church website built and deployed independently, from design to launch.",
    tech: "HTML",
    link: "https://github.com/topboyesa/bmc",
  },
  {
    name: "DevArchitect-AI",
    description: "A Python-based project exploring AI-assisted development tooling.",
    tech: "Python",
    link: "https://github.com/topboyesa/devarchitect-ai",
  },
  {
    name: "Portfolio",
    description: "This personal portfolio site, built with React and Vite.",
    tech: "JavaScript",
    link: "https://github.com/topboyesa/portfolio",
  },
];

function Projects() {
  return (
    <div>
      <h1>Projects</h1>
      <p>Here are some of the projects I've worked on.</p>
      <div className="project-grid">
        {projects.map((project) => (
          
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            key={project.name}
            >          
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <span className="project-tech">{project.tech}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Projects