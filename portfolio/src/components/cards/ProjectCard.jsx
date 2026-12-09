import { ExternalLinkIcon, GitHubIcon } from "../common/Icons.jsx";
import "./ProjectCard.css";

export default function ProjectCard({ project }) {
  const { title, description, image, technologies, github, live } = project;

  return (
    <article className="card card--interactive project-card">
      <div className="project-card__image">
        <img src={image} alt={`${title} preview`} loading="lazy" />
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">{description}</p>

        <ul className="pill-list project-card__tech">
          {technologies.map((tech) => (
            <li key={tech} className="pill">
              {tech}
            </li>
          ))}
        </ul>

        <div className="project-card__links">
          {github && (
            <a href={github} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <GitHubIcon />
              <span>GitHub</span>
            </a>
          )}

          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <span>Live Demo</span>
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
