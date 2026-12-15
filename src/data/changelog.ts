export type ChangelogChangeType = "Feature" | "Improvement" | "Fix";

export type ChangelogChange = {
  type: ChangelogChangeType;
  text: string;
};

export type ChangelogEntry = {
  id: string;
  version: string;
  date: string;
  dateLabel: string;
  title: string;
  summary: string;
  changes: ChangelogChange[];
  /** Add this when the release has a dedicated case study on the site. */
  caseStudyHref?: string;
  caseStudyLabel?: string;
  /** Further case studies from the same release, listed after the first. */
  moreCaseStudies?: { href: string; label: string }[];
};

/**
 * The public release history for the current portfolio repository.
 *
 * This intentionally starts with the repository's current era instead of
 * guessing at older versions of the domain. Keep entries newest-first and
 * add one line to `changes` for every user-facing feature or fix.
 */
export const changelogEntries: ChangelogEntry[] = [
  {
    id: "v0-9-0",
    version: "v0.9.0",
    date: "2026-12-15",
    dateLabel: "15 Dec 2026",
    title: "Vault case study",
    summary:
      "Bridge now has a case study: Vault, designed for the people who review, approve and sign trade documents.",
    caseStudyHref: "/work/vault",
    caseStudyLabel: "Read the Vault case study",
    changes: [
      { type: "Feature", text: "Added the Vault case study, on the invoice view, the workflow builder, signing on a phone and the design review." },
      { type: "Feature", text: "Added a recorded clip of a one-time workflow being created, from choosing documents to publishing." },
      { type: "Improvement", text: "The Bridge homepage card opens the Vault case study, and the sitemap lists it." },
      { type: "Improvement", text: "Reordered the homepage projects: Continuity and Bridge lead, followed by Puplar mobile and Puplar desktop." },
      { type: "Improvement", text: "More work cards show the Puplar dashboard and Continuity on their own backgrounds." },
      { type: "Fix", text: "More work cards on the Puplar studies are near-square again, and stay near desktop size on tablets." },
    ],
  },
  {
    id: "v0-8-0",
    version: "v0.8.0",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "Two Puplar case studies",
    summary:
      "Puplar now has two case studies: the mobile app redesign and the business dashboard. All three case studies can now appear in search results.",
    caseStudyHref: "/work/puplar-mobile",
    caseStudyLabel: "Read the Puplar mobile case study",
    moreCaseStudies: [{ href: "/work/puplar-desktop", label: "Read the Puplar desktop case study" }],
    changes: [
      { type: "Feature", text: "Added the Puplar mobile case study, on redesigning the app as it grew beyond virtual dollar cards." },
      { type: "Feature", text: "Added the Puplar desktop case study, on the business dashboard for payments, accounts and customers." },
      { type: "Improvement", text: "The Puplar homepage cards open their case studies and have shorter summaries." },
      { type: "Improvement", text: "Search engines can now index the Continuity and Puplar case studies, and the sitemap lists all three." },
      { type: "Improvement", text: "More work cards show only the project name above each title, and the titles use the full card width." },
    ],
  },
  {
    id: "v0-7-6",
    version: "v0.7.6",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "Continuity case study, told through the testers",
    summary:
      "The Continuity case study now leads with what testers did and said, and its introduction fits on the first screen.",
    caseStudyHref: "/work/continuity",
    caseStudyLabel: "Read the Continuity case study",
    changes: [
      { type: "Improvement", text: "Outcomes open with one tester’s 15-of-15 Captain America Journey; the 2,500+ tests moved into the release step." },
      { type: "Improvement", text: "Quoted the iPad tester’s reply to the revised landing: “It is better now.”" },
      { type: "Improvement", text: "Re-recorded the Follow video on the same Captain America Journey the tester described." },
      { type: "Improvement", text: "The List and Timeline decision now sits in a result card with a clear headline." },
      { type: "Improvement", text: "Merged the introduction into one paragraph and shortened the hero so Try Continuity shows on laptop screens without scrolling." },
      { type: "Fix", text: "The role now reads Product Designer & Engineer, and spelling follows British English throughout." },
    ],
  },
  {
    id: "v0-7-5",
    version: "v0.7.5",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "A shorter Continuity case study",
    summary:
      "The Continuity case study is about a fifth shorter, so a first read takes less time without losing the key decisions.",
    caseStudyHref: "/work/continuity",
    caseStudyLabel: "Read the Continuity case study",
    changes: [
      { type: "Improvement", text: "Cut repeated sections and trimmed the product rules from six to three." },
      { type: "Improvement", text: "Replaced the reading-order paragraphs with a diagram of five real guide shapes and the removed By series view." },
      { type: "Improvement", text: "Swapped a Captain America outcome for the 2,500+ automated tests that keep the product’s rules in place." },
      { type: "Fix", text: "Research takeaways now sit side by side, and the research cards keep an even gap in both columns." },
    ],
  },
  {
    id: "v0-7-4",
    version: "v0.7.4",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "A shorter mobile homepage",
    summary: "The homepage opens with the introduction on phones.",
    changes: [
      { type: "Improvement", text: "Temporarily hid the orange hero on screens 620px wide or narrower." },
    ],
  },
  {
    id: "v0-7-3",
    version: "v0.7.3",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "More room for mobile stat labels",
    summary: "The Continuity overview stat labels use 15px type and the full card width on phones.",
    caseStudyHref: "/work/continuity",
    caseStudyLabel: "Read the Continuity case study",
    changes: [
      { type: "Improvement", text: "Let the stat labels wrap naturally across the full width of each card on phones." },
    ],
  },
  {
    id: "v0-7-2",
    version: "v0.7.2",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "Case study layout and carousel fixes",
    summary:
      "The Continuity case study reads more smoothly on phones, and the Selected Work carousels have their original controls back.",
    caseStudyHref: "/work/continuity",
    caseStudyLabel: "Read the Continuity case study",
    changes: [
      { type: "Improvement", text: "Stacked the three overview stats at full width on phones." },
      { type: "Improvement", text: "Reframed the Bridge and Puplar previews in matching image containers under More work." },
      { type: "Fix", text: "The Android image and its cards scroll together, and selecting a card still switches the image." },
      { type: "Fix", text: "Restored the slim carousel progress bar and evenly spaced dots on touch screens." },
    ],
  },
  {
    id: "v0-7-1",
    version: "v0.7.1",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "Larger case study headings on mobile",
    summary:
      "The Continuity case study has larger chapter headings and a more prominent closing line on phones.",
    caseStudyHref: "/work/continuity",
    caseStudyLabel: "Read the Continuity case study",
    changes: [
      { type: "Improvement", text: "Enlarged the main headings and closing line on mobile, with wrapping that fits narrow screens." },
    ],
  },
  {
    id: "v0-7-0",
    version: "v0.7.0",
    date: "2026-12-14",
    dateLabel: "14 Dec 2026",
    title: "The Continuity case study",
    summary:
      "Continuity now has a full case study, from the reading-order problem to what shipped, how it was built, and what comes next.",
    caseStudyHref: "/work/continuity",
    caseStudyLabel: "Read the Continuity case study",
    changes: [
      { type: "Feature", text: "Added the Continuity case study, with screen recordings, community research, six product rules, and the Android reader." },
      { type: "Feature", text: "Added a floating chapter nav that shows reading progress and opens to list every chapter, sized to stay clear of the copy." },
      { type: "Feature", text: "Closed the case study with measured outcomes, a five-step build process, a reflection, and links to more work." },
      { type: "Feature", text: "Added orange cursor labels with high-contrast text for project names and case study links in Selected Work." },
      { type: "Feature", text: "Added three Flashpoint reading-route explorations and let readers expand case study images and recordings." },
      { type: "Improvement", text: "Aligned the bordered overview stats with the project facts and gave the case study more reading room on tablets." },
      { type: "Improvement", text: "Made the research board easier to scan and added the tester’s Captain America Journey to the outcomes." },
      { type: "Improvement", text: "Case study videos use the same white play and pause button as the project carousels." },
      { type: "Improvement", text: "Simplified the theme toggle and the top navigation, and refreshed the intro and footer." },
    ],
  },
  {
    id: "v0-6-5",
    version: "v0.6.5",
    date: "2026-11-30",
    dateLabel: "30 Nov 2026",
    title: "Selected Work, reordered",
    summary:
      "Continuity, Puplar Desktop, and Ledger now occupy their new positions across desktop and smaller screens.",
    changes: [
      { type: "Improvement", text: "Moved Continuity into Puplar Desktop’s former slot, Puplar Desktop into Ledger’s, and Ledger into Continuity’s." },
    ],
  },
  {
    id: "v0-6-4",
    version: "v0.6.4",
    date: "2026-11-04",
    dateLabel: "04 Nov 2026",
    title: "Work that leads with impact",
    summary:
      "Puplar’s project descriptions now foreground the work and its outcomes with a more varied, confident editorial voice.",
    changes: [
      { type: "Improvement", text: "Reframed the Puplar Mobile description around the user experience and its store-rating outcome." },
      { type: "Improvement", text: "Rewrote the Puplar Desktop description to lead with the unified operations workspace and its design principles." },
    ],
  },
  {
    id: "v0-6-3",
    version: "v0.6.3",
    date: "2026-10-10",
    dateLabel: "10 Oct 2026",
    title: "A clearer close",
    summary:
      "Mobile gallery controls now read more clearly, while the footer ends with a cleaner, more considered sign-off.",
    changes: [
      { type: "Improvement", text: "Enlarged mobile carousel dots and the active progress bar for easier scanning." },
      { type: "Improvement", text: "Simplified the footer sign-off to © 2026 Beck Kanno." },
      { type: "Fix", text: "Restored comfortable bottom spacing to the footer." },
    ],
  },
  {
    id: "v0-6-2",
    version: "v0.6.2",
    date: "2026-10-10",
    dateLabel: "10 Oct 2026",
    title: "Puplar’s showcase, refined",
    summary:
      "The Puplar project previews now keep their intended composition, with carousel controls tuned to the supplied design references.",
    changes: [
      { type: "Fix", text: "Restored proportional scaling and the bottom crop of the Puplar Mobile mockup." },
      { type: "Improvement", text: "Refined the Desktop carousel indicators with a full-height progress track and Figma-matched capsule styling." },
      { type: "Improvement", text: "Kept carousel indicators in sync with the gallery image count and autoplay progress." },
    ],
  },
  {
    id: "v0-6-1",
    version: "v0.6.1",
    date: "2026-09-07",
    dateLabel: "07 Sep 2026",
    title: "A clearer preview beyond the site",
    summary:
      "The portfolio now carries a more intentional identity when it is shared in a feed or message.",
    changes: [
      { type: "Feature", text: "Added a dedicated portfolio social preview image." },
      { type: "Improvement", text: "Updated the social preview image to the current portfolio direction." },
      { type: "Fix", text: "Refreshed the preview cache key so shared links pick up the latest image." },
    ],
  },
  {
    id: "v0-6-0",
    version: "v0.6.0",
    date: "2026-09-05",
    dateLabel: "05 Sep 2026",
    title: "The work stays current",
    summary:
      "Selected Work now reflects the projects, employer context, and evidence that are actually available to view.",
    changes: [
      { type: "Fix", text: "Removed duplicate Ledger previews from the gallery." },
      { type: "Improvement", text: "Updated the employer context to Bridge." },
      { type: "Fix", text: "Removed unavailable live-site links instead of leaving dead ends." },
      { type: "Feature", text: "Added the Sun Dial collection screenshots." },
      { type: "Improvement", text: "Reordered the Sun Dial gallery to follow the product story." },
    ],
  },
  {
    id: "v0-5-0",
    version: "v0.5.0",
    date: "2026-08-30",
    dateLabel: "30 Aug 2026",
    title: "The gallery gets a sharper frame",
    summary:
      "Project presentation was tightened across the work section, including a correction to the mobile footer crop.",
    changes: [
      { type: "Improvement", text: "Refined the portfolio galleries and project presentation." },
      { type: "Fix", text: "Fixed the mobile footer wordmark crop so the full name stays in frame." },
    ],
  },
  {
    id: "v0-4-0",
    version: "v0.4.0",
    date: "2026-08-26",
    dateLabel: "26 Aug 2026",
    title: "The footer becomes a destination",
    summary:
      "The footer was rebuilt as a complete closing surface for contact, navigation, theme, and identity.",
    changes: [
      { type: "Improvement", text: "Polished portfolio interactions and homepage behavior." },
      { type: "Feature", text: "Added the themed portfolio footer." },
      { type: "Improvement", text: "Refined the footer across Light, Dark, and Studio themes." },
      { type: "Improvement", text: "Tuned the Light footer sign-off and heart treatment." },
      { type: "Improvement", text: "Updated the footer presentation to match the current visual system." },
    ],
  },
  {
    id: "v0-3-0",
    version: "v0.3.0",
    date: "2026-08-22",
    dateLabel: "22 Aug 2026",
    title: "The portfolio becomes a system",
    summary:
      "A new themed shell brought the hero, work section, SEO layer, and deployment metadata into one coherent foundation.",
    changes: [
      { type: "Feature", text: "Rebuilt the portfolio around a themed hero strip and Selected Work section." },
      { type: "Feature", text: "Added the Light, Dark, and Studio theme system." },
      { type: "Feature", text: "Added SEO, AEO, Vercel Analytics, and UI polish." },
      { type: "Improvement", text: "Resolved the canonical URL from the deployment environment." },
    ],
  },
  {
    id: "v0-2-0",
    version: "v0.2.0",
    date: "2026-07-29",
    dateLabel: "29 Jul 2026",
    title: "Case-study groundwork",
    summary:
      "The repo moved from a portfolio shell toward a body of work that can explain decisions, not only display screens.",
    changes: [
      { type: "Feature", text: "Built the Ledger case study." },
      { type: "Improvement", text: "Expanded and refined the Ledger case-study content." },
      { type: "Improvement", text: "Updated project hero imagery." },
      { type: "Improvement", text: "Refreshed the immersive portfolio experience." },
    ],
    caseStudyHref: "/#project-ledger",
    caseStudyLabel: "Read the Ledger case study",
  },
  {
    id: "v0-1-0",
    version: "v0.1.0",
    date: "2026-05-19",
    dateLabel: "19 May 2026",
    title: "The current repo era begins",
    summary:
      "The foundation for the present portfolio was established: a Next.js site, a clear profile, and a navigable home.",
    changes: [
      { type: "Feature", text: "Added the Caesar app foundation." },
      { type: "Feature", text: "Added SEO metadata and profile content." },
      { type: "Improvement", text: "Updated portfolio metadata and the header." },
      { type: "Improvement", text: "Refined navigation and search indexing." },
    ],
  },
];

export const currentChangelogEntry = changelogEntries[0];
