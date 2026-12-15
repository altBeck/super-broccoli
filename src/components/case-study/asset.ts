import type { StaticImageData } from "next/image";

/** A file in public/case-studies, described like a static import so next/image can size it. */
export const asset = (src: string, width: number, height: number): StaticImageData => ({ src, width, height });
