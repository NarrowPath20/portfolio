import type { Project } from "../../types";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <li className="project-card">
      {project.image && (
        <img
          className="project-card__image"
          src={project.image}
          alt={`Screenshot of ${project.name}`}
          loading="lazy"
        />
      )}
      <div className="project-card__content">
        <h3>{project.name}</h3>
        {project.description.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <div className="project-card__links">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Code for ${project.name}`}
          >
            Code
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${project.name}`}
            >
              Live
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
