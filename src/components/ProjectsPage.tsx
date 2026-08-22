import { Suspense, lazy } from "react";

import { PROJECTS, type Project } from "../data/projects";
import { projectRoutePath } from "../routes.js";
import "../projects/projects.css";

const PROJECT_PREVIEWS: Record<string, ReturnType<typeof lazy>> = {
  "arctic-compute": lazy(() =>
    import("../shaders/globe/GlobeCollection").then((module) => {
      const Globe = module.GlobeCollection;
      return {
        default: () => (
          <Globe variant="energy-orb" hue={-45} saturation={0.6} brightness={0.95} speed={0.5} scale={1} />
        ),
      };
    }),
  ),
};

type ProjectsPageProps = {
  onSelect: (slug: string) => void;
};

export function ProjectsPage({ onSelect }: ProjectsPageProps) {
  return (
    <main className="projects-page" aria-labelledby="projects-title">
      <header className="projects-header">
        <h1 id="projects-title">Projects</h1>
        <p className="lede">
          Complete sites assembled from the catalog. Every renderer on these pages is a Community
          component, used in production layout rather than in a preview frame.
        </p>
      </header>

      <div className="projects-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} onSelect={onSelect} />
        ))}
      </div>
    </main>
  );
}

function ProjectCard({ project, onSelect }: { project: Project; onSelect: (slug: string) => void }) {
  const Preview = PROJECT_PREVIEWS[project.slug];

  return (
    <article className="projects-item">
      <a
        className="projects-item-link"
        href={projectRoutePath(project.slug)}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onSelect(project.slug);
        }}
      >
        <span className="projects-media" aria-hidden="true">
          {Preview ? (
            <Suspense fallback={null}>
              <Preview />
            </Suspense>
          ) : null}
          <span className="projects-media-label">{project.sections.length} pages</span>
        </span>
        <span className="projects-details">
          <span className="projects-title-row">
            <strong>{project.name}</strong>
            <span className="projects-status">{project.status}</span>
          </span>
          <span className="projects-summary">{project.summary}</span>
          <span className="projects-tags">
            {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
          </span>
        </span>
      </a>
    </article>
  );
}
