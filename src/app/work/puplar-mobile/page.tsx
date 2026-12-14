import type { Metadata } from "next";
import { notFound } from "next/navigation";

const draft = process.env.NODE_ENV === "development" ? () => import("./Study") : null;

export const metadata: Metadata = draft ? {
  title: "Puplar Mobile — Beyond virtual dollar cards",
  description: "Redesigning Puplar’s mobile app and visual identity as it grew from virtual dollar cards into a wallet for naira, dollars and crypto.",
  alternates: { canonical: "/work/puplar-mobile" },
  robots: { index: false, follow: false },
} : {};

export default async function Page() {
  if (!draft) notFound();
  const { default: Study } = await draft();
  return <Study />;
}
