import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { portfolioProjects } from "@/data/projects";
import { ChapterNav } from "./ChapterNav";
import { MoreWork } from "./StudyClose";
import "@/app/work/continuity/study.css";
import "./puplar.css";

type Props = {
  platform: "mobile" | "desktop";
  hero: ReactNode;
  title: string;
  intro: string;
  chapters: readonly (readonly [string, string])[];
  children: ReactNode;
};

export function PuplarStudy({ platform, hero, title, intro, chapters, children }: Props) {
  const mobile = platform === "mobile";
  const slug = mobile ? "puplar-mobile" : "puplar-desktop";
  const project = portfolioProjects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing portfolio project: ${slug}`);

  return (
    <main className={`case-study puplar-study puplar-${platform}`}>
      <Link className="study-close" href={`/#project-${slug}`} aria-label={`Close case study and return to Puplar ${platform}`}>
        <Image src="/case-studies/continuity/close.svg" width={18} height={18} alt="" />
      </Link>
      <div className="study-hero">
        <Image className="hero-logo" src="/case-studies/puplar/logo.svg" width={110} height={36} priority alt="Puplar" />
        <div className="puplar-screens">{hero}</div>
      </div>
      <ChapterNav sections={chapters} />
      <div className="study-body">
        <section id="overview" tabIndex={-1}>
          <h1>{title}</h1>
          <p className="study-claim">{intro}</p>
          <div className="puplar-links">
            {project.links?.map(({ href, label }) => (
              <a key={href} href={href} className="study-try" target="_blank" rel="noopener noreferrer">
                {label} <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <dl className="study-facts">
            <div><dt>My role</dt><dd><b>Product designer</b>{mobile ? "Redesign and visual identity in Figma" : "Financial operations dashboard in Figma"}</dd></div>
            {mobile && <div><dt>Year</dt><dd><b>2024</b>Built for iOS, then shipped to Android</dd></div>}
            <div><dt>Team</dt><dd><b>Precious Leo</b>Founder, my main contact through the build{" "}<b className="puplar-team-next">Tonye Banigo</b>Logo, graphics, flyers and promotional material</dd></div>
          </dl>
        </section>
        {children}
        <MoreWork current={platform} />
      </div>
    </main>
  );
}

export function Chapter({ id, title, emphasis, children }: {
  id: string;
  title: string;
  emphasis: string;
  children: ReactNode;
}) {
  return (
    <section id={id} tabIndex={-1}>
      <header className="study-heading"><h2>{title} <em>{emphasis}</em></h2></header>
      {children}
    </section>
  );
}
