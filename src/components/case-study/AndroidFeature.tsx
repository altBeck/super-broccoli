"use client";

import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useState } from "react";
import { asset } from "./asset";

const root = "/case-studies/continuity/";
const libraryComics = asset(root + "android-library-comics.webp", 900, 2000);
const journey = asset(root + "android-journey.webp", 900, 2000);
const libraryHome = asset(root + "android-library-home.webp", 900, 2000);
const sceneMyComics = asset(root + "android-scene-my-comics.webp", 1600, 1510);
const scenePlaceKept = asset(root + "android-scene-place-kept.webp", 1600, 1510);
const sceneLibrary = asset(root + "android-scene-library.webp", 1600, 1510);

type Chapter = {
  title: string;
  copy: string[];
  image: StaticImageData;
  alt: string;
  label: string;
  caption: string;
  /** Art-directed backdrop built from the comic the screen is about (scripts/make-android-scenes.py). */
  scene: StaticImageData;
};

const chapters: Chapter[] = [
  {
    title: "Starting point",
    copy: [
      "Readers arrive with comics they already own. Instead of starting from an empty shelf, Continuity starts from their folder: connect it once, and the comics on the device are recognised and grouped into series.",
      "Files stay where they are. Nothing is moved, copied, or uploaded.",
    ],
    image: libraryComics,
    scene: sceneMyComics,
    alt: "Continuity Android Library filtered to Comics: 161 comics, 29.1 GB on this device, grouped into series such as Absolute Superman, Doomquest, Hulk and Iron Man",
    label: "Your comics",
    caption: "161 comics already on the phone, recognised and grouped into series.",
  },
  {
    title: "Actions",
    copy: [
      "I kept three things separate: whether a file is on the phone, which comic it is, and how far the reader has got. Connecting a folder does not silently start a Journey or mark an issue read. A better match should never mean starting over.",
    ],
    image: journey,
    scene: scenePlaceKept,
    alt: "Continuity Android Journey for Iron Man (2026): 11 of 12 read, with Iron Man #12 up next and marked as on this device",
    label: "Journey",
    caption: "11 of 12 read, and the next issue marked as on this device: progress and availability, shown apart.",
  },
  {
    title: "What readers get",
    copy: [
      "The Library connects Reading, Comics, Journeys, Saved, Following, and History. Device checks also confirmed that the Reader reopened at the saved page without flashing page one.",
      "Comic artwork leads the visual system. Full-page reading is the default, with Cinematic reading available as an option.",
    ],
    image: libraryHome,
    scene: sceneLibrary,
    alt: "Continuity Android Library home: Continue reading Wolverine #66 in the Old Man Logan Journey, above rows of Your comics and Journeys",
    label: "Library",
    caption: "Continue reading, your comics and your Journeys on one page, led by the covers.",
  },
];

export function AndroidFeature() {
  const baseId = useId();
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const current = chapters[active];

  return (
    <div className="chapter-feature">
      <figure className="chapter-feature-visual">
        <div className="chapter-feature-stage">
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={current.label}
              className="chapter-feature-scene"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, ease: [0.2, 0, 0, 1] }}
            >
              <Image src={current.scene} alt="" aria-hidden="true" fill sizes="(max-width: 1100px) 100vw, 60vw" className="chapter-feature-backdrop" />
              <motion.div
                className="chapter-feature-device"
                initial={reduceMotion ? false : { y: 14, scale: 0.985 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.6, ease: [0.2, 0, 0, 1] }}
              >
                <div className="chapter-feature-screen">
                  <Image src={current.image} alt={current.alt} sizes="(max-width: 1100px) 40vw, 18vw" />
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption className="chapter-feature-caption" aria-live="polite">
          <span>{current.label}</span>
          <p>{current.caption}</p>
        </figcaption>
      </figure>

      <aside className="chapter-feature-aside" aria-label="Reading on Android">
        <div className="chapter-feature-cards">
          {chapters.map((chapter, index) => {
            const expanded = active === index;
            const triggerId = `${baseId}-trigger-${index}`;
            const panelId = `${baseId}-panel-${index}`;

            return (
              <section className="chapter-feature-card" data-open={expanded || undefined} key={chapter.title}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setActive(index)}
                  >
                    <span>{chapter.title}</span>
                    <svg className="chapter-feature-icon" viewBox="0 0 16 16" aria-hidden="true">
                      <circle cx="8" cy="8" r="7.25" />
                      <path d="M8 4.5v7M4.5 8h7" />
                    </svg>
                  </button>
                </h3>
                <div
                  className="chapter-feature-panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  inert={!expanded}
                >
                  <div className="chapter-feature-panel-inner">
                    <div className="chapter-feature-copy">
                      {chapter.copy.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
