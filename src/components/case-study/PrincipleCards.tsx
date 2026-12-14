"use client";

import { useEffect, useRef, useState } from "react";
import { MediaLightbox } from "./MediaLightbox";

type Principle = { title: string; body: string; evidence: string; clip: string };

const ROOT = "/case-studies/continuity/principles/";
// Desktop-sized screens with a real pointer play a clip on hover; phones, tablets and any
// window 1024px wide or narrower play it while it is on screen.
const HOVER = "(hover: hover) and (pointer: fine) and (min-width: 1025px)";

// Every card shows its clip above its copy, resting on its close-up still.
// Desktop: hovering (or focusing) a card plays its clip; leaving returns it to the still.
// Phones and tablets: a clip plays while it's on screen and pauses when it scrolls away.
// Reduced motion: clips stay on their still everywhere.
export function PrincipleCards({ items }: { items: readonly Principle[] }) {
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [hoverMode, setHoverMode] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia(HOVER);
    const update = () => setHoverMode(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const play = (i: number) => { const v = videos.current[i]; if (v && !still()) { v.currentTime = 0; v.play().catch(() => {}); } };
  // load() puts the clip back on its poster, the close-up still
  const stop = (i: number) => { const v = videos.current[i]; if (v && !v.paused) { v.pause(); v.load(); } };

  useEffect(() => {
    if (hoverMode || still()) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }
    }, { threshold: 0.5 });
    const list = [...videos.current];
    list.forEach((v) => v && io.observe(v));
    return () => { io.disconnect(); list.forEach((v) => v?.pause()); };
  }, [hoverMode]);

  return (
    <ol className={hoverMode ? "is-hover" : undefined}>
      {items.map((item, i) => (
        <li
          key={item.title}
          tabIndex={hoverMode ? 0 : undefined}
          onPointerEnter={hoverMode ? () => play(i) : undefined}
          onPointerLeave={hoverMode ? () => stop(i) : undefined}
          onFocus={hoverMode ? () => play(i) : undefined}
          onBlur={hoverMode ? () => stop(i) : undefined}
        >
          <MediaLightbox
            className="principle-preview"
            src={`${ROOT}${item.clip}.mp4`}
            poster={`${ROOT}${item.clip}.jpg`}
            label={`${item.title} demonstration`}
            onOpen={() => stop(i)}
          >
            <video
              ref={(el) => { videos.current[i] = el; }}
              src={`${ROOT}${item.clip}.mp4`}
              poster={`${ROOT}${item.clip}.jpg`}
              width={1120}
              height={700}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            />
          </MediaLightbox>
          <p><strong>{item.title}.</strong> {item.body}</p>
          <p className="study-principle-evidence">{item.evidence}</p>
        </li>
      ))}
    </ol>
  );
}
