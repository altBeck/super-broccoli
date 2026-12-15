"use client";

import { useEffect, useRef, useState } from "react";
import { MediaLightbox } from "./MediaLightbox";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  caption: React.ReactNode;
};

/**
 * A muted, looping product recording. It plays only while on screen, keeps a
 * poster for people who prefer reduced motion, and has a pause button.
 */
export function CaseVideo({ src, poster, width, height, label, caption }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) userPaused.current = true;
    // Start buffering about a screen and a half before the video arrives, so
    // it can play the moment it does instead of waiting on a slow connection.
    const warm = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      video.preload = "auto";
      warm.disconnect();
    }, { rootMargin: "150% 0px" });
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
      else if (!entry.isIntersecting) video.pause();
    }, { threshold: 0.35 });
    warm.observe(video);
    observer.observe(video);
    return () => { warm.disconnect(); observer.disconnect(); };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) { userPaused.current = false; video.play().catch(() => {}); }
    else { userPaused.current = true; video.pause(); }
  };

  return (
    <figure className="recording case-video">
      <div className="case-video-stage" style={{ aspectRatio: `${width} / ${height}` }}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          width={width}
          height={height}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        />
        <MediaLightbox
          className="case-video-expand"
          src={src}
          poster={poster}
          label={label}
          onOpen={() => { userPaused.current = true; ref.current?.pause(); }}
        />
        <button type="button" className="case-video-toggle" onClick={toggle} aria-label={paused ? "Play video" : "Pause video"} aria-pressed={paused}>
          {paused ? (
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5v13l10-6.5z" /></svg>
          ) : (
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 4h3.5v12H5zm6.5 0H15v12h-3.5z" /></svg>
          )}
        </button>
      </div>
      <figcaption><p>{caption}</p></figcaption>
    </figure>
  );
}
