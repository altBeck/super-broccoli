// Keep both drafts local, including deep links, until the case studies are approved.
export const puplarStudies = process.env.NODE_ENV === "development"
  ? { mobile: "/work/puplar-mobile", desktop: "/work/puplar-desktop" }
  : undefined;
