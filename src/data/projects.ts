import type { StaticImageData } from "next/image";
import { puplarStudies } from "./puplar-studies";
import puplarMobileHero from "@/images/hero-img/puplar-mobile-hero.png";
// import puplarWebHero from "@/images/hero-img/puplar-web-hero.png";
import sunDialHero from "@/images/hero-img/sun-dial-hero.png";
import sunDialLibraryEmpty from "@/images/projects/sundial/library-empty.png";
import sunDialLibraryFull from "@/images/projects/sundial/library-full.png";
import sunDialOptimizing from "@/images/projects/sundial/optimizing.png";
import sunDialSetting from "@/images/projects/sundial/setting.png";
import sunDialTranscript from "@/images/projects/sundial/transcript.png";
import bridge01 from "@/images/projects/breeze/01.png";
import bridge02 from "@/images/projects/breeze/02.png";
import bridge03 from "@/images/projects/breeze/03.png";
import bridge04 from "@/images/projects/breeze/04.png";
import bridge05 from "@/images/projects/breeze/05.png";
import continuityConnectedReading from "@/images/projects/continuity/connected-reading.webp";
import continuityDiscoverySearch from "@/images/projects/continuity/discovery-search.webp";
import continuityLibraryDetail from "@/images/projects/continuity/library-detail.webp";
import continuityLibrary from "@/images/projects/continuity/library.webp";
import continuityWebGraphic from "@/images/projects/continuity/continuity-web-graphic.png";
import dashBackground from "@/images/projects/dash/dash-background.webp";
import dashOrganisationalCommute from "@/images/projects/dash/organisational-commuting.webp";
import dashRideBooking from "@/images/projects/dash/ride-booking.webp";
import dashTripFeedback from "@/images/projects/dash/trip-feedback.webp";
import ledger01 from "@/images/projects/ledger/ledger-01.png";
import puplarDesktop01 from "@/images/projects/puplar-desktop/puplar-desktop-01.png";
import puplarDesktop02 from "@/images/projects/puplar-desktop/puplar-desktop-02.png";
// import puplarDesktop03 from "@/images/projects/puplar-desktop/puplar-desktop-03.png";
// import puplarDesktop04 from "@/images/projects/puplar-desktop/puplar-desktop-04.png";
import puplarDesktop05 from "@/images/projects/puplar-desktop/puplar-desktop-05.png";
import puplarDesktop06 from "@/images/projects/puplar-desktop/puplar-desktop-06.png";

export type ProjectTagIcon =
  | "product"
  | "design-system"
  | "web"
  | "mobile";

export type ProjectTag = {
  label: string;
  icon: ProjectTagIcon;
};

export type ProjectLink = {
  href: string;
  label: string;
};

export type GalleryImage = {
  src: StaticImageData | string;
  alt: string;
};

export type ComposedGalleryItem = {
  kind: "dash-device" | "continuity-desktop" | "continuity-mobile-pair";
  src: StaticImageData | string;
  alt: string;
  backgroundSrc?: StaticImageData | string;
  secondarySrc?: StaticImageData | string;
  secondaryAlt?: string;
};

export type GalleryItem =
  | StaticImageData
  | string
  | GalleryImage
  | ComposedGalleryItem;

export type Project = {
  title: string;
  slug: string;
  meta: string;
  summary: string;
  tags: ProjectTag[];
  links?: ProjectLink[];
  /** Internal case study route. When set, the card shows a hover overlay linking to it. */
  caseStudyHref?: string;
  gallery: GalleryItem[];
};

export const portfolioProjects: Project[] = [
  {
    title: "Puplar – Mobile",
    slug: "puplar-mobile",
    caseStudyHref: puplarStudies.mobile,
    meta: "Mobile product design",
    summary:
      "I redesigned Puplar as it grew beyond virtual dollar cards. I developed the app’s visual identity and brought crypto, naira and dollar accounts into one wallet.",
    tags: [
      { label: "Product", icon: "product" },
      { label: "Design System", icon: "design-system" },
      { label: "Mobile", icon: "mobile" },
    ],
    links: [
      {
        href: "https://apps.apple.com/us/app/usepuplar/id6451193227",
        label: "App Store",
      },
      {
        href: "https://play.google.com/store/apps/details?id=com.a.puplar&pcampaignid=web_share",
        label: "Google Play",
      },
    ],
    gallery: [puplarMobileHero],
  },
  {
    title: "Puplar – Desktop",
    slug: "puplar-dashboard",
    caseStudyHref: puplarStudies.desktop,
    meta: "Web product design",
    summary:
      "I designed Puplar’s business dashboard for finance and operations teams managing cross-border payments. They can track monthly volume, check a transfer and see which account or customer it belongs to.",
    tags: [
      { label: "Product", icon: "product" },
      { label: "Design System", icon: "design-system" },
      { label: "Web", icon: "web" },
    ],
    links: [{ href: "https://puplar.com", label: "Visit Platform" }],
    gallery: [
      puplarDesktop01,
      puplarDesktop02,
      // puplarDesktop03,
      // puplarDesktop04,
      puplarDesktop06,
      puplarDesktop05,
      // puplarWebHero,
    ],
  },
  {
    title: "Ledger",
    slug: "ledger",
    meta: "AI observability, B2B SaaS, 2026",
    summary:
      "As the Product Designer for Ledger, I designed an AI observability platform that brings provider connections, usage, costs, and session activity into one workspace. My work covered product architecture, interaction design, and a cohesive interface system, making complex AI operations easier to monitor and understand.",
    tags: [
      { label: "Product", icon: "product" },
      { label: "Design System", icon: "design-system" },
      { label: "Web", icon: "web" },
    ],
    gallery: [ledger01],
  },
  {
    title: "Bridge",
    slug: "bridge",
    caseStudyHref: "/work/vault",
    meta: "Trade technology products",
    summary:
      "As Lead Product Designer at Breeze, I design products developed through Bridge, its trade-technology company. My work spans digital trade finance, document governance, and compliance, covering product strategy, UX architecture, complex multi-role workflows, interaction design, and scalable design systems across products including Express, Vault, and Radar.",
    tags: [
      { label: "Product", icon: "product" },
      { label: "Design System", icon: "design-system" },
      { label: "Web", icon: "web" },
    ],
    links: [
      {
        href: "https://www.bridgenetwork.trade/",
        label: "Explore Bridge",
      },
    ],
    gallery: [bridge01, bridge02, bridge03, bridge04, bridge05],
  },
  {
    title: "Dash",
    slug: "dash",
    meta: "B2B commute, mobility platform, 2025",
    summary:
      "As Product Designer for Dash, I designed a multi-sided mobility platform spanning ride-hailing, vehicle rentals, and organisational commuting. My work covered UX architecture, booking and trip management, and interaction design across rider, driver, and organisation experiences, creating a consistent system for different transportation needs.",
    tags: [
      { label: "Product", icon: "product" },
      { label: "Design System", icon: "design-system" },
      { label: "Mobile", icon: "mobile" },
    ],
    gallery: [
      {
        kind: "dash-device",
        src: dashRideBooking,
        backgroundSrc: dashBackground,
        alt: "Dash mobile ride booking and discovery screen",
      },
      {
        kind: "dash-device",
        src: dashTripFeedback,
        backgroundSrc: dashBackground,
        alt: "Dash mobile trip completion and feedback screen",
      },
      {
        kind: "dash-device",
        src: dashOrganisationalCommute,
        backgroundSrc: dashBackground,
        alt: "Dash organisational commuting route screen",
      },
    ],
  },
  {
    title: "Continuity",
    slug: "continuity",
    caseStudyHref: "/work/continuity",
    meta: "Spoiler-safe comic discovery and reading guidance",
    summary:
      "I'm designing and building Continuity, a spoiler-safe companion that helps comic readers discover stories and navigate complex reading orders. I lead the product end to end, from strategy and UX architecture to interface design and engineering, connecting discovery, reading intelligence, and guided reading journeys.",
    tags: [
      { label: "Product", icon: "product" },
      { label: "Design System", icon: "design-system" },
      { label: "Web", icon: "web" },
    ],
    links: [
      {
        href: "https://readcontinuity.app/",
        label: "Visit Platform",
      },
    ],
    gallery: [
      {
        src: continuityWebGraphic,
        alt: "Continuity logo with a purple geometric mark and the Continuity wordmark on a dark gradient background",
      },
      {
        kind: "continuity-desktop",
        src: continuityDiscoverySearch,
        alt: "Continuity comic discovery and search results",
      },
      {
        kind: "continuity-mobile-pair",
        src: continuityLibrary,
        secondarySrc: continuityLibraryDetail,
        alt: "Continuity personal comic library",
        secondaryAlt: "Continuity library comic detail overlay",
      },
      {
        kind: "continuity-desktop",
        src: continuityConnectedReading,
        alt: "Continuity comic details and connected reading view",
      },
    ],
  },
  {
    title: "sunDial",
    slug: "sundial",
    meta: "Intent-based video compression tool, 2026",
    summary:
      "A desktop app that helps users compress and transcribe long recordings without touching FFmpeg commands.",
    tags: [
      { label: "Product", icon: "product" },
      { label: "Web", icon: "web" },
    ],
    gallery: [
      sunDialHero,
      sunDialLibraryEmpty,
      sunDialOptimizing,
      sunDialLibraryFull,
      sunDialSetting,
      sunDialTranscript,
    ],
  },
];
