"use client";

import { useState, type ReactNode } from "react";

/* On narrow screens the board shows its first five cards (the centre column) and offers the rest.
   Wider layouts show everything; the button is hidden there by CSS. */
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
