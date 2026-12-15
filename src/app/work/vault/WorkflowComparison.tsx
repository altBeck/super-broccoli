"use client";

import Image from "next/image";
import { useState } from "react";
import { MediaLightbox } from "@/components/case-study/MediaLightbox";

const paths = {
  once: [
    ["Select documents", "Pick files already in Vault, then route them."],
    ["Review and publish", "Name the workflow, check the attached files and publish once."],
  ],
  recurring: [
    ["Set document rules", "Choose document types, their source and what starts the review."],
    ["Review and activate", "Check the rules and routing, then activate for future documents."],
  ],
} as const;

const files = { once: ["select", "publish"], recurring: ["rules", "activate"] } as const;

export function WorkflowComparison() {
  const [mode, setMode] = useState<keyof typeof paths>("once");
  return (
    <div className="vault-compare">
      <h3>Compare the first and last steps</h3>
      <div className="vault-switch" role="group" aria-label="Workflow type">
        <button type="button" aria-pressed={mode === "once"} onClick={() => setMode("once")}>One-time</button>
        <button type="button" aria-pressed={mode === "recurring"} onClick={() => setMode("recurring")}>Recurring</button>
      </div>
      <div className="vault-steps" aria-live="polite" aria-atomic="true">
        {paths[mode].map(([title, caption], index) => {
          const src = "/case-studies/vault/" + files[mode][index] + ".webp";
          return (
            <figure key={title}>
              <MediaLightbox className="vault-step" kind="image" src={src} label={title}>
                <Image src={src} width={2160} height={1350} sizes="(max-width: 700px) 90vw, 440px" alt={title} />
              </MediaLightbox>
              <figcaption><b>{title}</b>{caption}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
