import type { Metadata } from "next";
import Study from "./Study";

export const metadata: Metadata = {
  title: "Puplar Desktop — A unified financial operations dashboard",
  description: "How I brought payments, virtual accounts, customers and transaction records together in Puplar’s business dashboard.",
  alternates: { canonical: "/work/puplar-desktop" },
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Study />;
}
