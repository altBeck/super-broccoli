import Image from "next/image";
import Link from "next/link";
import { puplarStudies } from "@/data/puplar-studies";
import { PuplarMobileComposition } from "@/components/work/PuplarMobileComposition";
import desktop from "@/images/projects/puplar-desktop/puplar-desktop-01.png";
import continuity from "@/images/projects/continuity/discovery-search.webp";
import bridge from "@/images/projects/breeze/01.png";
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

/** 15 of 15: one tester's Journey, every issue marked read. */
function JourneyGlyph() {
  return (
    <svg viewBox="0 0 72 40" aria-hidden="true">
      {Array.from({ length: 15 }, (_, i) => (
        <rect key={i} style={{ animationDelay: `${i * 0.04}s` }}
          x={1 + (i % 5) * 14.4} y={1 + Math.floor(i / 5) * 13.4} width="11" height="11" rx="2.5" fill={ACCENT} />
      ))}
    </svg>
  );
}

const outcomes = [
  { glyph: <JourneyGlyph />, value: "15 of 15", label: "issues of Captain America on one tester’s Journey during a four-to-five-day test" },
  { glyph: <SearchGlyph />, value: "53", label: "results for “iron man by bendis”, up from 0 in the first build" },
  { glyph: <ScanGlyph />, value: "76 s", label: "to scan a local comic library, down from 186 s" },
  { glyph: <PagesGlyph />, value: "28 of 28", label: "benchmark pages Cinematic view reads without skipping\u00a0art" },
];

const steps = [
  { title: "Decide and write it down", body: "160+ calls recorded with their reasons.", tint: false },
  { title: "Design in Figma", body: "Screens and states before any code.", tint: true },
  { title: "Build with\u00a0agents", body: "Claude and Codex, across 190 pull\u00a0requests.", tint: true },
  { title: "Judge on a real phone", body: "Every Android beta checked on a device.", tint: true },
  { title: "Stage the\u00a0release", body: "Local, then Preview, then my approval, with 2,500+ tests passing.", tint: false },
];

const reflections = [
  { title: "A rule, not a one-off fix", body: "The product got better each time I refused to patch one comic and wrote a rule every comic follows instead." },
  { title: "Evidence over my own opinion", body: "The phone overruled me more than once. Cinematic view became opt-in, and I dropped my own wish for automatic\u00a0Journeys." },
  { title: "What I’d keep", body: "Freezing the cover pipeline on 12 October. Accounts, Journeys and the Reader mattered more than more covers." },
];

const moreWork = {
  bridge: {
    href: "/work/vault",
    preview: (
      <div className="close-more-image project-media--bridge">
        <div className="project-media__asset-frame">
          <Image
            src={bridge}
            alt="Bridge trade finance product interface"
            fill
            sizes="(max-width: 700px) 100vw, 444px"
            className="project-media__image"
          />
        </div>
      </div>
    ),
    meta: "Bridge",
    title: "Designing Vault for the people who review, approve and sign trade documents",
  },
  mobile: {
    href: puplarStudies.mobile,
    preview: (
      <div className="close-more-image project-media--mobile">
        <PuplarMobileComposition
          backgroundSizes="(max-width: 700px) 100vw, 444px"
          phoneSizes="(max-width: 700px) 58vw, 256px"
        />
      </div>
    ),
    meta: "Puplar",
    title: "Crypto, local currencies and virtual cards, made simple to manage on a phone",
  },
  desktop: {
    href: puplarStudies.desktop,
    preview: (
      <div className="close-more-image close-more-image--desktop">
        <Image src={desktop} sizes="(max-width: 700px) 100vw, 640px" alt="Puplar dashboard on a laptop" />
      </div>
    ),
    meta: "Puplar",
    title: "A unified financial operations dashboard for payments, accounts and customers",
  },
  continuity: {
    href: "/work/continuity",
    preview: (
      <div className="close-more-image close-more-image--continuity">
        <Image src={continuity} sizes="(max-width: 700px) 90vw, 560px" alt="Continuity comic discovery and search results" />
      </div>
    ),
    meta: "Continuity",
    title: "Helping comic readers decide where to start and what to read next",
  },
};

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

export function MoreWork({ current = "continuity" }: { current?: "continuity" | "mobile" | "desktop" | "vault" }) {
  const items = {
    vault: [moreWork.continuity, moreWork.desktop],
    continuity: [moreWork.bridge, moreWork.mobile],
    mobile: [moreWork.desktop, moreWork.continuity],
    desktop: [moreWork.mobile, moreWork.continuity],
  }[current];
  return (
    <div className="close-more">
      <h2>More work</h2>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>
              {item.preview}
              <span>{item.meta}</span>
              <h3>{item.title}</h3>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
