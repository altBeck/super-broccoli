"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "./media-lightbox.css";

type Props = {
  src: string;
  label: string;
  kind?: "image" | "video";
  poster?: string;
  className?: string;
  children?: ReactNode;
  onOpen?: () => void;
};

export function MediaLightbox({ src, label, kind = "video", poster, className = "", children, onOpen }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const isImage = kind === "image";

  useEffect(() => {
    if (!open || !dialog.current) return;
    const element = dialog.current;
    element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (element.open) element.close();
    };
  }, [open]);

  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        className={`media-expand-trigger ${isImage ? "" : className}`.trim()}
        aria-label={`Expand ${label}`}
        aria-haspopup="dialog"
        onClick={() => { onOpen?.(); setOpen(true); }}
      >
        {isImage ? <span className={`media-expand-preview ${className}`.trim()}>{children}</span> : children}
        <span className="media-expand-hint" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M8 3H3v5M16 3h5v5M3 16v5h5m13-5v5h-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="media-lightbox"
        aria-label={label}
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <button type="button" className="media-lightbox-close" onClick={close} aria-label="Close expanded media">×</button>
        {open && (isImage ? (
          // The local original keeps its native proportions in the overlay.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={label} />
        ) : (
          <video src={src} poster={poster} controls autoPlay muted loop playsInline aria-label={label} />
        ))}
      </dialog>
    </>
  );
}
