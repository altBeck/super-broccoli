import type { Metadata } from "next";
import Study from "./Study";

export const metadata: Metadata = {
  title: "Puplar Mobile — Beyond virtual dollar cards",
  description: "Redesigning Puplar’s mobile app and visual identity as it grew from virtual dollar cards into a wallet for naira, dollars and crypto.",
  alternates: { canonical: "/work/puplar-mobile" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Study />;
}
