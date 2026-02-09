import "../styles/projects.css";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="anchor-offset section-bg">
      <div className="container fade-in">
        <h2 className="section-title">Projects</h2>
        <div className="grid grid-3 projects-grid">
          {projects.map((p, idx) => (
            <ProjectCard key={idx} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
