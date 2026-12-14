import { studyNumbers, studyNumbersAsOf, studyPrinciples } from "@/data/continuity-study";
import { PrincipleCards } from "./PrincipleCards";
import "./facts.css";

export function StudyNumbers() {
  return (
    <div className="study-numbers">
      <dl>
        {studyNumbers.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <p>Figures as of {studyNumbersAsOf}.</p>
    </div>
  );
}

export function StudyPrinciples() {
  return (
    <div className="study-principles">
      <div className="study-principles-intro">
        <h3>Three things I believe about finding comics.</h3>
        <p>Each one started as a bug a reader could have hit. Each is now written into code or tests, so a new screen can’t quietly undo it.</p>
      </div>
      <PrincipleCards items={studyPrinciples} />
    </div>
  );
}
