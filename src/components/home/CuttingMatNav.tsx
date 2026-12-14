import Link from "next/link";
import { RESUME } from "@/data/links";
import { CuttingMatBehavior } from "./CuttingMatBehavior";
import { ThemeToggle } from "./ThemeToggle";

export function CuttingMatNav() {
  return (
    <header className="cutting-mat">
      <CuttingMatBehavior />
      <nav className="cutting-mat__nav" aria-label="Primary navigation">
        <Link className="cutting-mat__brand" href="/">Beck Kanno.</Link>
        <div className="cutting-mat__links">
          <Link className="nav-label" href="/#work">Work</Link>
          <Link className="nav-label" href="/#about-me">About</Link>
          <a className="nav-label" href={RESUME} target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
        <ThemeToggle />
      </nav>
    </header>
  );
}
