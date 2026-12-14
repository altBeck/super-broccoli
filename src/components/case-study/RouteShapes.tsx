// The five real guides from the 4 October 2026 stress test of the reading model
// (docs/reading-intelligence-stress-test.md in the Continuity repo), each drawn as its shape
// and paired with what it forced the model to change.

const sq = (x: number, y: number, dashed = false, key?: string) => (
  <rect key={key ?? `${x}-${y}`} x={x} y={y} width="14" height="14" rx="3" className={dashed ? "shape-optional" : "shape-issue"} />
);

const shapes = [
  {
    name: "Duke",
    shape: "One miniseries, five issues.",
    forced: "Stays a plain list. The model can’t make a simple story look complicated.",
    glyph: <>{[0, 1, 2, 3, 4].map((i) => sq(30 + i * 22, 29))}</>,
  },
  {
    name: "Hickman’s Road to Secret Wars",
    shape: "Several runs, read interleaved.",
    forced: "Marking every comic essential or optional didn’t fit, so tiers became optional.",
    glyph: (
      <>
        <polyline points="37,22 59,50 81,22 103,50 125,22" className="shape-path" />
        {[0, 2, 4].map((i) => sq(30 + i * 22, 15, false, `a${i}`))}
        {[1, 3].map((i) => sq(30 + i * 22, 43, false, `b${i}`))}
      </>
    ),
  },
  {
    name: "Secret Wars",
    shape: "A nine-issue event with dozens of optional tie-ins.",
    forced: "Order works issue by issue, and can say two came out the same day.",
    glyph: (
      <>
        {[0, 1, 2, 3, 4, 5].map((i) => sq(19 + i * 22, 15, false, `c${i}`))}
        {[0, 2, 3, 5].map((i) => sq(19 + i * 22, 43, true, `t${i}`))}
      </>
    ),
  },
  {
    name: "Where to Start With Batman",
    shape: "Several good places to start.",
    forced: "A route can change which comics it includes, not just their order.",
    glyph: (
      <>
        <path d="M37 36 C55 36 55 12 73 12 M37 36 H73 M37 36 C55 36 55 60 73 60" className="shape-path" />
        <circle cx="30" cy="36" r="7" className="shape-issue" />
        {[0, 1].map((i) => [sq(73 + i * 22, 5, false, `p${i}`), sq(73 + i * 22, 29, false, `q${i}`), sq(73 + i * 22, 53, false, `r${i}`)])}
      </>
    ),
  },
  {
    name: "Essential X-Men",
    shape: "Decades of eras across several titles.",
    forced: "Where nobody knows the right order, the guide says so instead of guessing.",
    glyph: (
      <>
        {[0, 1].map((i) => sq(19 + i * 18, 29, false, `e${i}`))}
        <rect x="67" y="29" width="14" height="14" rx="3" className="shape-unknown" />
        <text x="74" y="40" className="shape-q">?</text>
        {[0, 1, 2].map((i) => sq(97 + i * 18, 29, false, `f${i}`))}
      </>
    ),
  },
];

export function RouteShapes() {
  return (
    <figure className="route-shapes">
      <ol>
        {shapes.map((s) => (
          <li key={s.name}>
            <svg viewBox="0 0 160 72" aria-hidden="true">{s.glyph}</svg>
            <h4>{s.name}</h4>
            <p className="route-shape">{s.shape}</p>
            <p className="route-forced">{s.forced}</p>
          </li>
        ))}
      </ol>
      <figcaption>The five guides I ran through the model on 4 October. Paper tests of the model, not tests with readers. Solid squares are comics in the route; dashed ones are optional.</figcaption>
    </figure>
  );
}
