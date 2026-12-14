"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type {
  ComposedGalleryItem,
  GalleryImage,
  GalleryItem,
  Project,
} from "@/data/projects";
import Link from "next/link";
import { projectHover } from "./ProjectHoverLabel";
import puplarBackground from "@/images/projects/puplar-mobile/puplar-bg-image.webp";
import puplarPhone from "@/images/projects/puplar-mobile/puplar-mobile-1.webp";

const SLIDE_DURATION = 5000;

function isComposedGalleryItem(
  item: GalleryItem,
): item is ComposedGalleryItem {
  return typeof item === "object" && "kind" in item;
}

function isGalleryImage(item: GalleryItem): item is GalleryImage {
  return typeof item === "object" && !("kind" in item) && "alt" in item;
}

function ProjectSlide({
  item,
  project,
  activeIndex,
  slideCount,
}: {
  item: GalleryItem;
  project: Project;
  activeIndex: number;
  slideCount: number;
}) {
  if (isGalleryImage(item)) {
    return (
      <div className="project-media__asset-frame">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 900px) 100vw, 50vw"
          className="project-media__image"
        />
      </div>
    );
  }

  if (isComposedGalleryItem(item)) {
    if (item.kind === "dash-device") {
      return (
        <div className="project-composition project-composition--dash">
          {item.backgroundSrc ? (
            <Image
              src={item.backgroundSrc}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 50vw"
              className="project-composition__dash-background"
            />
          ) : null}
          <Image
            src={item.src}
            alt={item.alt}
            className="project-composition__dash-device"
            sizes="(max-width: 900px) 54vw, 27vw"
          />
        </div>
      );
    }

    if (item.kind === "continuity-mobile-pair") {
      return (
        <div className="project-composition project-composition--continuity">
          <div className="project-composition__continuity-mobile project-composition__continuity-mobile--detail">
            {item.secondarySrc ? (
              <Image
                src={item.secondarySrc}
                alt={item.secondaryAlt ?? ""}
                fill
                sizes="(max-width: 900px) 23vw, 12vw"
                className="project-composition__image"
              />
            ) : null}
          </div>
          <div className="project-composition__continuity-mobile project-composition__continuity-mobile--library">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 900px) 44vw, 22vw"
              className="project-composition__image"
            />
          </div>
        </div>
      );
    }

    return (
      <div className="project-composition project-composition--continuity">
        <div className="project-composition__continuity-desktop">
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 900px) 86vw, 43vw"
            className="project-composition__image"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`project-media__asset-frame project-media__asset-frame--${activeIndex}`}
    >
      <Image
        src={item}
        alt={`${project.title} interface preview ${activeIndex + 1} of ${slideCount}`}
        fill
        sizes="(max-width: 900px) 100vw, 50vw"
        className="project-media__image"
      />
    </div>
  );
}

export function PuplarProjectMedia({ project }: { project: Project }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [cycleKey, setCycleKey] = useState(0);
  const reduceMotion = useReducedMotion();
  const elapsedRef = useRef(0);
  const cycleCompletedRef = useRef(false);
  const isMobileProject = project.slug === "puplar-mobile";
  const slideCount = isMobileProject ? 1 : project.gallery.length;
  const isPlaying = !isPaused && reduceMotion !== true;

  const selectSlide = useCallback((index: number) => {
    cycleCompletedRef.current = true;
    elapsedRef.current = 0;
    setProgress(0);
    setCycleKey((key) => key + 1);
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    if (slideCount < 2 || isPaused || reduceMotion === true) return;

    let elapsed = elapsedRef.current;
    let previousFrame = performance.now();
    let frame = 0;

    const updateProgress = (now: number) => {
      elapsed += now - previousFrame;
      previousFrame = now;

      if (elapsed >= SLIDE_DURATION) {
        elapsedRef.current = 0;
        cycleCompletedRef.current = true;
        setProgress(0);
        setActiveIndex((index) => (index + 1) % slideCount);
        return;
      }

      elapsedRef.current = elapsed;
      setProgress((elapsed / SLIDE_DURATION) * 100);
      frame = window.requestAnimationFrame(updateProgress);
    };

    frame = window.requestAnimationFrame(updateProgress);

    return () => {
      window.cancelAnimationFrame(frame);
      if (cycleCompletedRef.current) {
        cycleCompletedRef.current = false;
      } else {
        elapsedRef.current = elapsed;
      }
    };
  }, [activeIndex, cycleKey, isPaused, reduceMotion, slideCount]);

  const selectRelative = useCallback(
    (direction: -1 | 1) => {
      if (slideCount < 2) return;
      selectSlide((activeIndex + direction + slideCount) % slideCount);
    },
    [activeIndex, selectSlide, slideCount],
  );

  // Cursor label (mouse only): the project's name, or "Read case study" where one
  // exists. It steps aside over the carousel's own controls.
  const hoverText = project.caseStudyHref ? "Read case study" : project.title;
  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if ((event.target as Element).closest("button")) {
      projectHover.hide();
      return;
    }
    projectHover.show(hoverText, event.clientX, event.clientY);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectRelative(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectRelative(1);
    }
  };

  return (
    <div
      className={`project-media project-media--${isMobileProject ? "mobile" : "desktop"} project-media--${project.slug}`}
      role="group"
      aria-roledescription={slideCount > 1 ? "carousel" : undefined}
      aria-label={`${project.title} project imagery`}
      tabIndex={slideCount > 1 ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
      onPointerLeave={() => projectHover.hide()}
    >
      {isMobileProject ? (
        <div className="puplar-mobile-composition">
          <Image
            className="puplar-mobile-composition__background"
            src={puplarBackground}
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 100vw, 50vw"
          />
          <Image
            className="puplar-mobile-composition__phone"
            src={puplarPhone}
            alt="Puplar mobile app showing balances, crypto actions, and a portfolio"
            priority
            sizes="(max-width: 900px) 58vw, 28vw"
          />
        </div>
      ) : (
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            className="project-media__slide"
            key={activeIndex}
            initial={reduceMotion ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: [0.2, 0, 0, 1],
            }}
          >
            <ProjectSlide
              item={project.gallery[activeIndex]}
              project={project}
              activeIndex={activeIndex}
              slideCount={slideCount}
            />
          </motion.div>
        </AnimatePresence>
      )}

      {project.caseStudyHref ? (
        // Pointer target only; keyboard users reach the case study from the card's link.
        <Link
          className="project-media__case-study"
          href={project.caseStudyHref}
          tabIndex={-1}
          aria-hidden="true"
        />
      ) : null}

      {slideCount > 1 ? (
        <div
          className="project-media__pagination"
          role="group"
          aria-label="Choose project image"
        >
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Show image ${index + 1} of ${slideCount}`}
              aria-current={index === activeIndex ? "true" : undefined}
              style={
                index === activeIndex
                  ? ({
                      "--progress": reduceMotion ? "100%" : `${progress}%`,
                    } as CSSProperties)
                  : undefined
              }
              onClick={() => selectSlide(index)}
            />
          ))}
        </div>
      ) : null}

      {slideCount > 1 ? (
        <button
          className="project-media__playback"
          type="button"
          aria-label={
            reduceMotion === true
              ? "Autoplay disabled by reduced motion preference"
              : isPlaying
                ? "Pause image carousel"
                : "Play image carousel"
          }
          aria-pressed={!isPlaying}
          disabled={reduceMotion === true}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {!isPlaying ? (
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M6 3.5v13l10-6.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 4h3.5v12H5zm6.5 0H15v12h-3.5z" />
            </svg>
          )}
        </button>
      ) : null}
    </div>
  );
}
