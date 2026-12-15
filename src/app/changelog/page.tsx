import type { Metadata } from "next";
import Link from "next/link";
import { CuttingMatNav } from "@/components/home/CuttingMatNav";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { SurfaceTexture } from "@/components/home/SurfaceTexture";
import {
  changelogEntries,
  currentChangelogEntry,
  type ChangelogEntry,
} from "@/data/changelog";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "A dated release log for Beck Kanno's portfolio, covering the current repository era.",
  alternates: { canonical: "/changelog" },
};

function VersionLink({ entry }: { entry: ChangelogEntry }) {
  if (entry.caseStudyHref) {
    return (
      <Link
        className="changelog-entry__version"
        href={entry.caseStudyHref}
        aria-label={`Read the ${entry.version} case study`}
      >
        {entry.version}
        <span aria-hidden="true">↗</span>
      </Link>
    );
  }

  return (
    <a
      className="changelog-entry__version"
      href={`#${entry.id}`}
      aria-label={`Link to ${entry.version} release notes`}
    >
      {entry.version}
      <span aria-hidden="true">#</span>
    </a>
  );
}

export default function ChangelogPage() {
  const oldestEntry = changelogEntries[changelogEntries.length - 1];

  return (
    <SurfaceTexture className="page-shell changelog-shell" tone="page">
      <CuttingMatNav />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <main id="main-content" className="changelog-page">
        <header className="changelog-page__hero">
          <div className="changelog-page__intro">
            <p className="changelog-page__eyebrow">Release log / portfolio system</p>
            <h1>Changelog</h1>
            <p>
              A running record of what changed, when it changed, and what the
              work is becoming. This log begins with the current repository era;
              older domain history can be added when it is documented.
            </p>
          </div>

          <aside className="changelog-page__latest" aria-label="Latest release">
            <span>Latest release</span>
            <a href={`#${currentChangelogEntry.id}`}>
              {currentChangelogEntry.version}
              <span aria-hidden="true">↓</span>
            </a>
            <time dateTime={currentChangelogEntry.date}>
              {currentChangelogEntry.dateLabel}
            </time>
          </aside>
        </header>

        <div className="changelog-page__rule" aria-hidden="true" />

        <dl className="changelog-page__stats" aria-label="Changelog summary">
          <div>
            <dt>Releases</dt>
            <dd>{String(changelogEntries.length).padStart(2, "0")}</dd>
          </div>
          <div>
            <dt>Log starts</dt>
            <dd>{oldestEntry.dateLabel}</dd>
          </div>
          <div>
            <dt>Format</dt>
            <dd>Features + fixes</dd>
          </div>
        </dl>

        <section className="changelog-history" aria-labelledby="release-history-title">
          <div className="changelog-history__heading">
            <h2 id="release-history-title">Release history</h2>
            <p>Newest first</p>
          </div>

          <div className="changelog-list">
            {changelogEntries.map((entry) => (
              <article className="changelog-entry" id={entry.id} key={entry.id}>
                <div className="changelog-entry__meta">
                  <VersionLink entry={entry} />
                  <time dateTime={entry.date}>{entry.dateLabel}</time>
                </div>

                <div className="changelog-entry__body">
                  <p className="changelog-entry__type">{entry === currentChangelogEntry ? "Current release" : "Release"}</p>
                  <h3>{entry.title}</h3>
                  <p className="changelog-entry__summary">{entry.summary}</p>

                  <ul className="changelog-entry__changes">
                    {entry.changes.map((change) => (
                      <li key={`${entry.id}-${change.type}-${change.text}`}>
                        <span className="changelog-entry__change-type">{change.type}</span>
                        <span>{change.text}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.caseStudyHref && entry.caseStudyLabel ? (
                    <div className="changelog-entry__case-studies">
                      {[{ href: entry.caseStudyHref, label: entry.caseStudyLabel }, ...(entry.moreCaseStudies ?? [])].map((study) => (
                        <Link key={study.href} className="changelog-entry__case-study" href={study.href}>
                          {study.label}
                          <span aria-hidden="true">↗</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </SurfaceTexture>
  );
}
