"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

export const chapters = [
  ["overview", "Overview"],
  ["problem", "The problem"],
  ["community-research", "Community research"],
  ["built", "How I built it"],
  ["routes", "Choosing a route"],
  ["android", "Reading on Android"],
  ["feedback", "Learning from feedback"],
  ["outcomes", "Outcomes"],
  ["reflection", "Reflection"],
] as const;

// Restore the morph used by the original Ledger case study.
// Opened, the panel grows to show every chapter at once and the full title of
// the current one, like the reference index menu: 31px rows under a 48px bar.
// Both sizes stay inside the gutter, at least 32px clear of the case study copy.
const morph = { type: "spring", stiffness: 520, damping: 42, mass: 0.72 } as const;
const ROW = 31;
const CLOSED_WIDTH = 224;
const OPEN_WIDTH = 304; // fits the longest chapter title, "Learning from feedback"
const MIN_WIDTH = 200;
const COPY_GAP = 32;
// The bar's fixed parts (icon, selector, progress and padding) take 146px; the label gets the rest.
const labelWidth = (width: number) => width - 146;

export function ChapterNav({ sections = chapters }: { sections?: ReadonlyArray<readonly [string, string]> }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [space, setSpace] = useState(OPEN_WIDTH);
  const reduced = useReducedMotion();
  const [keyboard, setKeyboard] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(Math.round(Math.max(0, Math.min(1, window.scrollY / Math.max(1, max))) * 100));
      let index = 0;
      sections.forEach(([id], i) => {
        if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 180) index = i;
      });
      setActive(index);
      // Room between the nav's left edge and the copy column, less the gap.
      const nav = ref.current?.getBoundingClientRect();
      const body = document.querySelector(".study-body");
      if (nav && body && !window.matchMedia("(max-width: 1023px)").matches) {
        const copyLeft = body.getBoundingClientRect().left + parseFloat(getComputedStyle(body).paddingLeft);
        setSpace(Math.max(MIN_WIDTH, copyLeft - nav.left - COPY_GAP));
      } else setSpace(window.innerWidth - 36);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  useEffect(() => {
    if (!open) return;
    const activeLink = list.current?.querySelector<HTMLElement>('[aria-current="location"]');
    if (list.current && activeLink) list.current.scrollTop = Math.max(0, activeLink.offsetTop - 62);
    const dismiss = (event: PointerEvent) => { if (!ref.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setKeyboard(true); setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", dismiss); document.removeEventListener("keydown", escape); };
  }, [open]);

  const transition = reduced || keyboard ? { duration: 0 } : morph;
  const closedWidth = Math.min(CLOSED_WIDTH, space);
  const width = open ? Math.min(OPEN_WIDTH, space) : closedWidth;
  const shift = width - CLOSED_WIDTH;
  return (
    <motion.nav ref={ref} className="chapter-nav" aria-label="Case study chapters"
      initial={false} animate={{ width, height: open ? 48 + 12 + sections.length * ROW : 48, borderRadius: open ? 16 : 100 }} transition={transition}>
      <button ref={trigger} className="chapter-trigger" aria-expanded={open} aria-controls="chapter-list"
        onClick={(event) => { setKeyboard(event.detail === 0); setOpen(!open); }}>
        <Image className="chapter-menu-icon" src="/case-studies/continuity/menu.svg" width={18} height={18} alt="" />
        <motion.span className="chapter-current" initial={false} animate={{ width: labelWidth(width) }} transition={transition}>{sections[active][1]}</motion.span>
        <motion.span className="chapter-selector" initial={false} animate={{ x: shift }} transition={transition}>
          <Image src="/case-studies/continuity/selector.svg" width={18} height={18} alt="" />
        </motion.span>
        <motion.b className="chapter-progress" initial={false} animate={{ x: shift }} transition={transition}>{progress}%</motion.b>
      </button>
      <motion.div ref={list} id="chapter-list" className="chapter-list" inert={!open} aria-hidden={!open}
        initial={false} animate={{ opacity: open ? 1 : 0, transform: open ? "translateY(0px)" : "translateY(-6px)" }}
        transition={{ duration: reduced || keyboard ? 0 : open ? .18 : .1 }}>
        {sections.map(([id, label], i) => <a key={id} href={`#${id}`} aria-current={active === i ? "location" : undefined}
          onClick={(event) => {
            event.preventDefault(); setKeyboard(event.detail === 0); setOpen(false);
            const section = document.getElementById(id);
            section?.scrollIntoView({ behavior: reduced || event.detail === 0 ? "instant" : "smooth", block: "start" });
            section?.focus({ preventScroll: true });
            history.replaceState(null, "", `#${id}`);
          }}>{label}</a>)}
      </motion.div>
    </motion.nav>
  );
}
