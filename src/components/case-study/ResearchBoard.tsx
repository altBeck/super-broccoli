"use client";

import { useState, type ReactNode } from "react";

/* The board opens on its centre column (three posts and my finding) and offers the rest, at every width. */
export function ResearchBoard({ children, total }: { children: ReactNode; total: number }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <div id="research-board" className="research-board" data-expanded={expanded}>
        {children}
      </div>
      <button type="button" className="research-show-all" aria-controls="research-board" aria-expanded={expanded} onClick={() => setExpanded((open) => !open)}>
        {expanded ? "Show fewer" : `Show all ${total}`}
      </button>
    </>
  );
}
