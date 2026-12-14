"use client";

import { AnimatePresence, motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

/**
 * One cursor label shared by every project card on the page (after spoony.work).
 * An orange chip rides above the pointer on a spring; moving from one project to
 * the next keeps the chip up and rolls the old name out and the new one in.
 * Mouse only: touch and pen never see it.
 */

type Listener = (text: string | null, x: number, y: number) => void;
const listeners = new Set<Listener>();
let current: { text: string | null; x: number; y: number } = { text: null, x: 0, y: 0 };

function emit() {
  listeners.forEach((listener) => listener(current.text, current.x, current.y));
}

export const projectHover = {
  show(text: string, x: number, y: number) {
    current = { text, x, y };
    emit();
  },
  move(x: number, y: number) {
    if (current.text === null) return;
    current = { ...current, x, y };
    emit();
  },
  hide() {
    if (current.text === null) return;
    current = { ...current, text: null };
    emit();
  },
};

const SPRING = { stiffness: 420, damping: 34, mass: 0.6 };
const ROLL = { duration: 0.3, ease: [0.2, 0, 0, 1] as const };
const STAGGER = 0.014;
const subscribeToHydration = () => () => {};

// Called as a function so the motion.span is AnimatePresence's direct child (popLayout needs that).
function rollingWord(text: string, still: boolean) {
  const chars = Array.from(text);
  return (
    <motion.span
      key={text}
      className="project-hover-label__word"
      aria-hidden="true"
      initial="below"
      animate="in"
      exit="above"
    >
      {chars.map((char, index) => (
        <motion.span
          key={index}
          className="project-hover-label__char"
          variants={{
            below: { y: still ? "0%" : "110%" },
            in: { y: "0%", transition: { ...ROLL, delay: still ? 0 : index * STAGGER } },
            above: { y: still ? "0%" : "-110%", transition: { ...ROLL, delay: still ? 0 : index * STAGGER } },
          }}
        >
          {char === " " ? " " : char}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function ProjectHoverLabel() {
  const reduceMotion = useReducedMotion() === true;
  const mounted = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [text, setText] = useState<string | null>(null);
  const [lastText, setLastText] = useState("");
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  useEffect(() => {
    let wasVisible = false;
    const listener: Listener = (nextText, nextX, nextY) => {
      if (nextText !== null && (!wasVisible || reduceMotion)) {
        // Appear at the pointer rather than flying in from the last spot.
        x.jump(nextX);
        y.jump(nextY);
      } else {
        x.set(nextX);
        y.set(nextY);
      }
      wasVisible = nextText !== null;
      setText(nextText);
      if (nextText !== null) setLastText(nextText);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, [reduceMotion, x, y]);

  if (!mounted) return null;

  return createPortal(
    <motion.div
      className="project-hover-label"
      aria-hidden="true"
      style={{ x, y }}
      initial={false}
      animate={{ opacity: text === null ? 0 : 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
    >
      <span className="project-hover-label__chars">
        <AnimatePresence initial={false} mode="popLayout">
          {rollingWord(lastText, reduceMotion)}
        </AnimatePresence>
      </span>
    </motion.div>,
    document.body,
  );
}
