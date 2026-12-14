import evidence from "@/data/continuity-reddit-evidence.json";
import "./research.css";
import { ResearchBoard } from "./ResearchBoard";

type ResearchCard = (typeof evidence.cards)[number];

// Editorial placement only: every quote, handle and link comes from the JSON.
// The centre column holds shorter posts; the outer columns hold longer quotes.
// DOM order (centre, left, right) is also the reading order when the board stacks.
// The board opens on three posts and my finding (the centre column); the other five wait behind "Show all".
const centre = ["newcomer-overload", "missing-tie-ins", "creator-run"];
const left = ["search-guides", "manual-checklists", "shareable-lists"];
const right = ["branching-next", "thematic-playlists"];

const marvelThread = "https://www.reddit.com/r/MarvelUnlimited/comments/1wymr60/new_marvel_comics_app_screenshots/";

function findCard(id: string): ResearchCard {
  const card = evidence.cards.find((item) => item.id === id);
  if (!card) throw new Error(`Missing research source: ${id}`);
  return card;
}

function SourceLink({ card }: { card: ResearchCard }) {
  return (
    <a href={card.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${card.author}’s source in ${card.subreddit} (opens in a new tab)`}>
      View source <span aria-hidden="true">↗</span>
    </a>
  );
}

function RedditMark() {
  return <span className="research-platform" role="img" aria-label="Reddit">r</span>;
}

/* Short post: source on top, like a Reddit thread row. */
function PostCard({ card }: { card: ResearchCard }) {
  return (
    <figure className="research-card research-card--post">
      <div className="research-card-source">
        <RedditMark />
        <span className="research-author">{card.author}</span>
        <span className="research-subreddit" aria-hidden="true">•</span>
        <span className="research-subreddit">{card.subreddit}</span>
      </div>
      <blockquote cite={card.sourceUrl}><p>{card.quote}</p></blockquote>
      <figcaption>
        {card.isExcerpt && <span className="research-excerpt">Excerpt</span>}
        <SourceLink card={card} />
      </figcaption>
    </figure>
  );
}

/* Longer quote: quote mark first, attribution at the foot. */
function QuoteCard({ card }: { card: ResearchCard }) {
  return (
    <figure className="research-card research-card--quote">
      <span className="research-mark" aria-hidden="true">“</span>
      <blockquote cite={card.sourceUrl}><p>{card.quote}</p></blockquote>
      <figcaption>
        <a className="research-card-source research-attribution" href={card.sourceUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${card.author}’s source in ${card.subreddit} (opens in a new tab)`}>
          <RedditMark />
          <span>
            <span className="research-author">{card.author} <span aria-hidden="true">↗</span></span>
            <span className="research-subreddit">{card.subreddit}{card.isExcerpt && " · Excerpt"}</span>
          </span>
        </a>
      </figcaption>
    </figure>
  );
}

export function ResearchDiscussions() {
  return (
    <section id="community-research" className="community-research" tabIndex={-1} aria-label="Community research">
      <header className="study-heading"><h2>Readers asked <em>for a clearer path.</em></h2></header>

      <figure className="research-board-figure">
        <ResearchBoard total={centre.length + left.length + right.length + 1}>
          <div className="research-column research-column--centre">
            {centre.map((id, i) => i === 0 ? <PostCard key={id} card={findCard(id)} /> : <QuoteCard key={id} card={findCard(id)} />)}
            <aside className="research-card research-card--finding" aria-label="My study of Marvel’s new app">
              <h3>What I found in Marvel’s new app</h3>
              <p>In r/MarvelUnlimited’s thread on the app, readers’ top complaints were page margins and fit, events split by series, facsimile reprints breaking “next”, and filters that had been cut.</p>
              <a href={marvelThread} target="_blank" rel="noopener noreferrer" aria-label="View the r/MarvelUnlimited thread on Marvel’s new app (opens in a new tab)">View thread <span aria-hidden="true">↗</span></a>
            </aside>
          </div>
          <div className="research-column research-column--left">
            {left.map((id) => <QuoteCard key={id} card={findCard(id)} />)}
          </div>
          <div className="research-column research-column--right">
            {right.map((id) => <QuoteCard key={id} card={findCard(id)} />)}
          </div>
        </ResearchBoard>
        <figcaption className="visually-hidden">Public posts in r/MarvelUnlimited, r/marvelcomics and r/AbsoluteUniverse, checked on 13 December 2026. These readers weren’t talking about Continuity, and their posts don’t measure demand.</figcaption>
      </figure>

      <div className="research-takeaway">
        <div><h3>What I took from it</h3><p>These accounts point to a gap between finding a comic and following a story. Unclear entry points, scattered reading orders, weak search and manual tracking leave readers doing the connecting work.</p><p>Conversations with experienced readers in the GetComics community added the collector’s side: reading-list formats, completeness and metadata accuracy. That helped separate what newcomers struggle with from what established collectors need.</p></div>
        <div><h3>The design response</h3><p>I designed Continuity to connect Search and Answers, Story Hubs with route choices, and Journeys with saved progress. Playlists and shareable lists, which two readers asked for, are still open questions. Whether the design reduces the work still needs testing with readers.</p></div>
      </div>
    </section>
  );
}
