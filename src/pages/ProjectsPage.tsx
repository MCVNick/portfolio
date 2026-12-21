import { projects } from "../data/site";

export function ProjectsPage() {
  return (
    <section className="stack">
      <div className="section-heading">
        <p className="eyebrow">Work</p>
        <h1>Projects</h1>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <h2>{project.title}</h2>
            {"video" in project && project.video ? (
              <details>
                <summary>Video Walkthrough</summary>
                <video src={project.video} controls preload="metadata" />
              </details>
            ) : null}
            {"embed" in project && project.embed ? (
              <details>
                <summary>Embedded Website</summary>
                <p>{project.embed.note}</p>
                <iframe title={project.embed.title} src={project.embed.src} />
              </details>
            ) : null}
            <div className="project-links">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p>{project.description}</p>
            {"extra" in project && project.extra ? <p>{project.extra}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
