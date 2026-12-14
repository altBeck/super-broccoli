import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import bridge from "@/images/projects/breeze/01.png";
import puplarMobile from "@/images/hero-img/puplar-mobile-hero.png";
import "./close.css";

// The close-out of a case study: outcomes, how it was built, reflection and more work.
// Structure after pranaykotadia.in/edequity, without its eyebrows (see case-study design rules).
// Every figure comes from the Continuity case study write-up, as of 11 December 2026.

const ACCENT = "#5b4bd0";

/** 0 results, then 53: an empty dashed bar above a filled one. */
function SearchGlyph() {
  return (
    <svg viewBox="0 0 72 40" aria-hidden="true">
      <rect x="1" y="7" width="70" height="8" rx="4" fill="none" stroke="#b8b4c4" strokeDasharray="3 3" />
      <rect className="glyph-grow" x="1" y="24" width="70" height="8" rx="4" fill={ACCENT} />
    </svg>
  );
}

/** 186 s, then 76 s: the new bar is 76/186 of the old one. */
function ScanGlyph() {
  return (
    <svg viewBox="0 0 72 40" aria-hidden="true">
      <rect x="1" y="7" width="70" height="8" rx="4" fill="#cfccd8" />
      <rect className="glyph-grow" x="1" y="24" width={70 * (76 / 186)} height="8" rx="4" fill={ACCENT} />
    </svg>
  );
}

/** 28 of 28 benchmark pages: a full grid of 28 squares. */
function PagesGlyph() {
  return (
    <svg viewBox="0 0 72 40" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <rect key={i} className="glyph-pop" style={{ animationDelay: `${i * 0.03}s` }}
          x={1 + (i % 7) * 10.2} y={1 + Math.floor(i / 7) * 10} width="7.5" height="7.5" rx="1.5" fill={ACCENT} />
      ))}
    </svg>
  );
}

/** 2,500+ tests: a dense field of checks, a few still landing. */
function TestsGlyph() {
  return (
    <svg viewBox="0 0 72 40" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <circle key={i} className="glyph-pop" style={{ animationDelay: `${i * 0.025}s` }}
          cx={3 + (i % 10) * 7.3} cy={5 + Math.floor(i / 10) * 10} r="2.4" fill={ACCENT} />
      ))}
    </svg>
  );
}

const outcomes = [
  { glyph: <SearchGlyph />, value: "53", label: "results for “iron man by bendis”, up from 0 in the first build" },
  { glyph: <ScanGlyph />, value: "76 s", label: "to scan a local comic library, down from 186 s" },
  { glyph: <PagesGlyph />, value: "28 of 28", label: "benchmark pages Cinematic view reads with no artwork skipped" },
  { glyph: <TestsGlyph />, value: "2,500+", label: "automated tests, including the rules this case study describes" },
];

const steps = [
  { title: "Decide and write it down", body: "Each product call recorded with its reason, more than 160 of them, so the next session starts from my rules.", tint: false },
  { title: "Design in Figma", body: "Screens and states designed first. The Android Home was approved in Figma on 8 November.", tint: true },
  { title: "Build with agents", body: "Claude and Codex built in parallel branches, through 190 pull requests.", tint: true },
  { title: "Judge on a real phone", body: "All 111 Android betas were installed and checked at device size before moving on.", tint: true },
  { title: "Release through staging", body: "Staging first, then a release I approve. Nothing merges while checks are failing.", tint: false },
];

const reflections = [
  { title: "A rule, not a one-off fix", body: "The product got better each time I refused to patch one comic and wrote a rule every comic follows instead." },
  { title: "Evidence over my own opinion", body: "The phone overruled me more than once. Cinematic view became opt-in, and I dropped my own wish for automatic Journeys." },
  { title: "What I’d keep", body: "Freezing the cover pipeline on 12 October. Accounts, Journeys and the Reader mattered more than more covers." },
];

const moreWork: { href: string; image: StaticImageData; alt: string; meta: string; title: string }[] = [
  {
    href: "/#project-bridge",
    image: bridge,
    alt: "Bridge trade finance product interface",
    meta: "Bridge, Breeze · Trade technology",
    title: "Trade finance, document governance and compliance across Express, Vault and Radar",
  },
  {
    href: "/#project-puplar-mobile",
    image: puplarMobile,
    alt: "Puplar mobile app showing balances, crypto actions and a portfolio",
    meta: "Puplar · Mobile product design",
    title: "Crypto, local currencies and virtual cards, made simple to manage on a phone",
  },
];

export function StudyOutcomes({ notMeasured }: { notMeasured: React.ReactNode }) {
  return (
    <>
      <ul className="close-outcomes">
        {outcomes.map((item) => (
          <li key={item.value}>
            {item.glyph}
            <b>{item.value}</b>
            <p>{item.label}</p>
          </li>
        ))}
      </ul>
      <p className="close-unmeasured"><b>Not measured yet.</b> {notMeasured}</p>
    </>
  );
}

export function StudyProcess() {
  return (
    <div className="close-process">
      <ol>
        {steps.map((step, i) => (
          <li key={step.title} data-tint={step.tint || undefined}>
            <span>{String(i + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
      <p className="close-loop" aria-label="Each correction on the phone went back into design as a new rule or test.">
        <span aria-hidden="true">↺</span> Each correction on the phone went back into design as a rule or a test
      </p>
    </div>
  );
}

export function StudyReflection() {
  return (
    <div className="close-reflection">
      {reflections.map((item) => (
        <div key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export function MoreWork() {
  return (
    <div className="close-more">
      <h2>More work</h2>
      <ul>
        {moreWork.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>
              <div className="close-more-image">
                <Image src={item.image} alt={item.alt} sizes="(max-width: 700px) 100vw, 40vw" />
              </div>
              <span>{item.meta}</span>
              <h3>{item.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
