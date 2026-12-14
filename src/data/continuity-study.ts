// Facts and principles for the Continuity case study.
// Source: the "Continuity case study" write-up (claude.ai artifact H8dS139sVKeRs8Z5GzYrBm),
// drawn from the product's recorded decisions. Figures as of 11 December 2026.

export const studyNumbersAsOf = "December 2026";

export const studyNumbers = [
  { value: "630,203", label: "comic issues in the catalogue index" },
  { value: "~300", label: "reading routes I authored or approved" },
  { value: "111", label: "Android betas judged on a real phone" },
] as const;

export const studyPrinciples = [
  {
    title: "Search answers with the story, not a pile of matches",
    body: "I’d rather search work out whether you typed a series, a creator or a storyline and answer with that thing, than hand you a ranked list of near misses. A named guide never replaces its issues: they sit right under it.",
    evidence: "“old man logan” answers with the story arc, its issues right under it",
    clip: "story",
  },
  {
    title: "A filter never hides a comic on a hunch",
    body: "A filter should narrow only on what the catalogue actually knows. I’d rather it return nothing and say what it set aside than hide a comic on a hunch. A typed word can reorder results but never empty them.",
    evidence: "Filtering Spider-Verse to TPB says 7 comics aren’t shown, and why",
    clip: "filter",
  },
  {
    title: "A fix for one comic has to work for all of them",
    body: "I don’t fix one comic. Every fix is checked across the whole catalogue for comics with the same shape, and a fix written for one title gets rejected.",
    evidence: "“squirrel girl” names both runs that share the title, and counts them together",
    clip: "shared",
  },
  {
    title: "The order comics came out isn’t the order to read them",
    body: "Timeline and List can look different, but they always show the same reading order. When a route only follows release order, it says so, and comics released the same day are never called\u00a0interchangeable.",
    evidence: "Spider-Verse reads the same in Timeline and List: Edge of Spider-Verse, then Amazing\u00a0Spider-Man",
    clip: "order",
  },
  {
    title: "If it’s a guess, say so",
    body: "I’d rather the product admit a guess than hide one. Search says when a result is a near spelling, a route can mark a comic “may include”, and when the catalogue is down, search says it couldn’t answer.",
    evidence: "“spidr-verse” shows Spider-Verse, and says it did",
    clip: "guess",
  },
  {
    title: "Browse freely, sign up only when it matters",
    body: "Nobody should need an account to look around. Guests can search, browse guides and preview Journeys. I ask for an account only at a personal action, and that action completes after\u00a0sign-up.",
    evidence: "Browsing Spider-Verse needs no account; Start Journey asks for one",
    clip: "guest",
  },
] as const;
