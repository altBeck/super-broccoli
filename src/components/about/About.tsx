import { CopyEmailButton } from "@/components/CopyEmailButton";
import { DitheredImage } from "./DitheredImage";

const GITHUB = "https://github.com/altBeck";
const LINKEDIN = "https://linkedin.com/in/kanno-beck";
const RESUME = "https://drive.google.com/file/d/1aHxPLyLBoWj1fThDj4QyoNZ93nR00pbh/view?usp=sharing";

/** Document glyph for the resume button. */
const FileIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M6.25 1.875H8.10667C9.0175 1.875 9.9775 2.2025 10.8792 2.6975C11.7875 3.19583 12.6783 3.8875 13.4608 4.67083C14.2433 5.45417 14.9333 6.3425 15.4308 7.2475C15.9233 8.145 16.25 9.09833 16.25 10V15.625C16.25 16.288 15.9866 16.9239 15.5178 17.3928C15.0489 17.8616 14.413 18.125 13.75 18.125H6.25C5.58696 18.125 4.95107 17.8616 4.48223 17.3928C4.01339 16.9239 3.75 16.288 3.75 15.625V4.375C3.75 3.71196 4.01339 3.07607 4.48223 2.60723C4.95107 2.13839 5.58696 1.875 6.25 1.875ZM12.5767 5.55417C11.9796 4.95226 11.3139 4.42252 10.5933 3.97583C10.6144 4.10583 10.625 4.23889 10.625 4.375V6.25C10.625 6.58152 10.7567 6.89946 10.9911 7.13388C11.2255 7.3683 11.5435 7.5 11.875 7.5H13.75C13.8867 7.5 14.0203 7.51056 14.1508 7.53167C13.7051 6.81334 13.1768 6.14965 12.5767 5.55417Z"
      fill="currentColor"
    />
  </svg>
);

export function About() {
  return (
    <section className="about" id="about-me" aria-labelledby="about-title">
      <h2 className="about__title" id="about-title">
        About
      </h2>

      <div className="about__grid">
        <div className="about__head">
          <h3 className="about__role">Lead Product Designer</h3>
        </div>

        <div className="about__portrait">
          <DitheredImage
            src="/media/portrait.webp"
            alt="Portrait of Beck Kanno"
            rest={{ cell: 7, levels: 3 }}
            hover={{ cell: 2, levels: 8 }}
          />
        </div>

        <div className="about__content">
          <p className="about__copy">
            I design complex digital products across{" "}
            <strong>fintech, AI, and operational software</strong>, turning
            complicated workflows and business rules into clear, usable
            experiences.
          </p>
          <p className="about__copy">
            Currently, I lead product design at <strong>Breeze</strong>, working
            on products developed through <strong>Bridge</strong>, its
            trade-technology company. My work spans product strategy, UX
            architecture, interaction design, design systems, and collaboration
            with engineering.
          </p>
          <p className="about__copy">
            With <strong>6+ years across product design and frontend development</strong>,
            {" "}I approach products beyond individual screens, thinking about how
            the entire system works, behaves, and comes together.
          </p>
          <p className="about__copy">
            Outside work, I&rsquo;m usually reading or thinking about technology,
            physics, comics, geopolitics, and futurism.
          </p>
          <p className="about__copy">
            Find me on{" "}
            <a className="about__link" href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>{" "}
            or{" "}
            <a
              className="about__link"
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            , or reach me by{" "}
            <CopyEmailButton
              className="about__link about__email-link"
              tooltipId="about-email-tooltip"
            >
              email
            </CopyEmailButton>
            .
          </p>

          <a
            className="about__resume"
            href={RESUME}
            target="_blank"
            rel="noreferrer"
          >
            <FileIcon />
            View my résumé ↗
          </a>
        </div>
      </div>
    </section>
  );
}
