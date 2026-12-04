import { projects } from "../../data/projects";
import { ProjectCard } from "../ProjectCard/ProjectCard";
import "./Projects.css";

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <ul className="projects__list" role="list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </section>
  );
}
