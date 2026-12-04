import type { Metadata } from "next";
import { Maker } from "@/components/maker";
import { currentSale } from "@/components/ui";
import { cleanName } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Make a pack",
  description: "Type a child’s first name and preview an A4 tracing page in English or Hindi.",
};

export default async function MakePage({
  searchParams,
}: {
  searchParams: Promise<{ name?: string; pack?: string }>;
}) {
  const query = await searchParams;
  const initialName = cleanName(query.name ?? "") || "Aanya";
  const initialPack = query.pack === "story" || query.pack === "festival" || query.pack === "name" ? query.pack : "name";
  return (
    <section className="page">
      <div className="wrap">
        <h1>Make a pack with their name</h1>
        <p className="lede">
          A tracing page, a festival line, or a seat on the night train. First name only. Ready in about a minute.
        </p>
        <Maker onSale={currentSale()} initialName={initialName} initialPack={initialPack} />
      </div>
    </section>
  );
}
