import "./ProjectCard.css";

export default function ProjectCard({ project, index }) {
  return (
    <div className="project-card" style={{ "--delay": `${index * 0.08}s` }}>
      <div className="project-header">
        <div className="project-emoji">{project.emoji}</div>
        <div className="project-tags">
          {project.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
        </div>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      {project.tools && (
        <div className="project-tools">
          {project.tools.map(t => <span key={t} className="tool-badge">{t}</span>)}
        </div>
      )}
      {project.link && (
        <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
          Read More ↗
        </a>
      )}
    </div>
  );
}
