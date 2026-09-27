import Image from "next/image";
import Link from "next/link";
import { CuttingMatBehavior } from "./CuttingMatBehavior";
import { Smiley } from "./Smiley";
import { ThemeToggle } from "./ThemeToggle";

export function CuttingMatNav() {
  return (
    <header className="cutting-mat">
      <CuttingMatBehavior />
      <Image
        className="cutting-mat__asset"
        src="/media/frame-2.webp"
        alt=""
        fill
        sizes="100vw"
        unoptimized
      />

      <nav className="cutting-mat__nav" aria-label="Primary navigation">
        <div className="cutting-mat__signature">
          <Smiley />
          <Link className="cutting-mat__brand" href="/" aria-label="Beck. Home">
            Beck.
          </Link>
        </div>

        <div className="cutting-mat__links">
          <Link className="nav-label nav-label--work" href="/#work">
            <span className="nav-label__face"><span>Work</span></span>
          </Link>
          <Link className="nav-label nav-label--about" href="/#about-me">
            <span className="nav-label__face"><span>About</span></span>
          </Link>
          <button
            className="nav-label nav-label--gallery cutting-mat__gallery-link"
            type="button"
            aria-label="Gallery"
            aria-describedby="gallery-tooltip"
          >
            <span className="nav-label__face"><span>Gallery</span></span>
            <span id="gallery-tooltip" className="cutting-mat__tooltip" role="tooltip">
              Coming Soon
            </span>
          </button>
        </div>

        <ThemeToggle />
      </nav>
    </header>
  );
}
