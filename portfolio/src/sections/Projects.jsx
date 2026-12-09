import ProjectCard from "../components/cards/ProjectCard.jsx";
import SectionHeader from "../components/common/SectionHeader.jsx";
import { projectGroups } from "../data/projects.js";
import "./Projects.css";

const formatCount = (count) => `${count} ${count === 1 ? "Project" : "Projects"}`;

export default function Projects() {
  return (
    <section className="section">
      <SectionHeader
        eyebrow="What I've Built"
        title="My Projects"
        description="Turning ideas into reality through code, creativity, and continuous learning."
      />

      {projectGroups.map(({ title, featured, projects }) => (
        <div key={title} className="project-group">
          <div className="project-group__header">
            <h2 className="project-group__title">{title}</h2>
            <span className="pill">{formatCount(projects.length)}</span>
          </div>

          <div
            className={`card-grid ${featured ? "project-group__grid--featured" : ""}`}
            style={{ "--grid-min": "320px" }}
          >
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
