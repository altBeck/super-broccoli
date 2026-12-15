"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { asset } from "./asset";

const frame = asset("/case-studies/puplar/iphone-frame.webp", 874, 1766);
import { MediaLightbox } from "./MediaLightbox";

type Screen = {
  src: StaticImageData;
  label: string;
  description: string;
  alt: string;
  framed?: boolean;
};

/** A screenshot inside the iPhone frame. The frame's screen is transparent, so the shot sits underneath it. */
export function PhoneFrame({ src, alt, priority = false }: { src: StaticImageData; alt: string; priority?: boolean }) {
  return (
    <span className="puplar-device">
      <Image className="puplar-device-screen" src={src} unoptimized priority={priority} alt={alt} />
      <Image className="puplar-device-frame" src={frame} unoptimized priority={priority} alt="" />
    </span>
  );
}

function Preview({ screen, phone }: { screen: Screen; phone: boolean }) {
  const { src, alt } = screen;
  return (
    <MediaLightbox kind="image" src={src.src} label={alt} className={phone ? "puplar-phone" : screen.framed ? "puplar-wide puplar-framed" : "puplar-wide"}>
      {phone ? <PhoneFrame src={src} alt={alt} /> : (
        <Image src={src} sizes="(max-width: 1023px) 100vw, 920px" alt={alt} />
      )}
    </MediaLightbox>
  );
}

export function ScreenFigure({ screen, phone = false }: { screen: Screen; phone?: boolean }) {
  return (
    <figure className="puplar-figure">
      <Preview screen={screen} phone={phone} />
      <figcaption><b>{screen.label}</b> {screen.description}</figcaption>
    </figure>
  );
}

export function ScreenSwitcher({ screens, label, phone = false }: {
  screens: Screen[];
  label: string;
  phone?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const active = screens[index];
  return (
    <div className={`puplar-switcher${phone ? " puplar-switcher-phone" : ""}`}>
      <div role="group" aria-label={label} className="puplar-options">
        {screens.map((screen, i) => (
          <button key={screen.label} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
            {screen.label}<span className="puplar-stop">.</span>
            <span>{screen.description}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p className="puplar-caption"><b>{active.label}.</b> {active.description}</p>
        <Preview screen={active} phone={phone} />
      </div>
    </div>
  );
}
