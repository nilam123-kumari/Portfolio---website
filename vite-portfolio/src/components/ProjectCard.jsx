import "../styles/project-card.css";

export default function ProjectCard({ project }) {
  const { title, description, tech, image, github, demo } = project;
  return (
    <article className="project-card card">
      <div className="project-thumb" style={{ backgroundImage: `url('${image}')` }} />
      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="text-muted">{description}</p>
        <div className="tech">
          {tech.map((t) => (
            <span key={t} className="chip">{t}</span>
          ))}
        </div>
        <div className="project-actions">
          <a className="button button-ghost" href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="button" href={demo} target="_blank" rel="noreferrer">Live Demo</a>
        </div>
      </div>
    </article>
  );
}
