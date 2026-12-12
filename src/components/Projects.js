import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>

      <div className="projects-container">

        <div className="project-card">
          <img src="/images/netflix.png" alt="Netflix Clone" />
          <h3>Netflix Clone</h3>
          <p>
            A responsive Netflix homepage built using React, HTML and CSS.
          </p>
          <button>View Project</button>
        </div>

        <div className="project-card">
          <img src="/images/visionstock.png" alt="VisionStock" />
          <h3>VisionStock</h3>
          <p>
            AI Powered Inventory Intelligence Platform with modern UI.
          </p>
          <button>View Project</button>
        </div>

        <div className="project-card">
          <img src="/images/portfolio.png" alt="Portfolio" />
          <h3>Portfolio Website</h3>
          <p>
            Personal portfolio created using React and CSS with responsive design.
          </p>
          <button>View Project</button>
        </div>

      </div>
    </section>
  );
}

export default Projects;