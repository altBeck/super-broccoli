import { portfolioProjects } from "@/data/projects";
import { ProjectBlock } from "./ProjectBlock";
import { ProjectHoverLabel } from "./ProjectHoverLabel";

export function SelectedWork() {
  const projectsBySlug = new Map(
    portfolioProjects.map((project) => [project.slug, project]),
  );
  const columns = [
    ["puplar-mobile", "puplar-dashboard", "dash"],
    ["continuity", "bridge", "ledger"],
  ];

  return (
    <section
      className="selected-work"
      id="work"
      aria-labelledby="selected-work-title"
    >
      <h2 id="selected-work-title">Selected Work</h2>

      <div className="project-list">
        {columns.map((column, columnIndex) => (
          <div className="project-column" key={columnIndex}>
            {column.map((slug) => {
              const project = projectsBySlug.get(slug);
              return project ? (
                <ProjectBlock key={project.slug} project={project} />
              ) : null;
            })}
          </div>
        ))}
      </div>
      <ProjectHoverLabel />
    </section>
  );
}
