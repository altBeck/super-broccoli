import Link from "next/link";
import type { Project } from "@/data/projects";
import { WorkTagIcon } from "@/components/home/WorkTagIcon";
import { PuplarProjectMedia } from "./PuplarProjectMedia";

export function ProjectBlock({ project }: { project: Project }) {
  return (
    <article
      id={`project-${project.slug}`}
      className={`editorial-project editorial-project--${project.slug}`}
      aria-labelledby={`${project.slug}-title`}
    >
      <PuplarProjectMedia project={project} />

      <div className="editorial-project__content">
        <h3 id={`${project.slug}-title`}>{project.title}</h3>

        <div className="editorial-project__details">
          <ul className="project-tags">
            {project.tags.map((tag) => (
              <li key={tag.label} className="project-tag">
                <WorkTagIcon icon={tag.icon} />
                {tag.label}
              </li>
            ))}
          </ul>

          <p className="project-meta__summary">{project.summary}</p>
          {project.caseStudyHref || project.links?.length ? (
            <div className="project-links" aria-label={`${project.title} links`}>
              {project.caseStudyHref ? (
                <Link className="project-link" href={project.caseStudyHref}>
                  Read case study ↗
                </Link>
              ) : null}
              {project.links?.map((link) => (
                <a
                  key={link.href}
                  className="project-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${link.label} (opens in a new tab)`}
                >
                  <span>{link.label}</span>
                  <svg
                    className="project-link__icon"
                    viewBox="0 0 16 16"
                    width="16"
                    height="16"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M3.5 12.5L12.5 3.5M4.5 3.5H12.5V11.5" />
                  </svg>
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
