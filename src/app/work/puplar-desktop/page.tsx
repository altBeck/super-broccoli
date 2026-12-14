import type { Metadata } from "next";
import { notFound } from "next/navigation";

const draft = process.env.NODE_ENV === "development" ? () => import("./Study") : null;

export const metadata: Metadata = draft ? {
  title: "Puplar Desktop — A unified financial operations dashboard",
  description: "How I brought payments, virtual accounts, customers and transaction records together in Puplar’s business dashboard.",
  alternates: { canonical: "/work/puplar-desktop" },
  robots: { index: false, follow: false },
} : {};

export default async function Page() {
  if (!draft) notFound();
  const { default: Study } = await draft();
  return <Study />;
}
