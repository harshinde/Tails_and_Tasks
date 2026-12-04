import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cleanName } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "The Night Train to Nani’s",
  description: "The first pages of a winter story. Read them free, then print a copy with their name.",
};

export function generateStaticParams() {
  return [{ slug: "night-train" }];
}

export default async function StoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ name?: string }>;
}) {
  const { slug } = await params;
  if (slug !== "night-train") notFound();
  const query = await searchParams;
  const name = cleanName(query.name ?? "") || "Aanya";

  return (
    <section className="page">
      <div className="wrap story">
        <p className="crumbs">
          <Link href="/stories">Story shelf</Link>
        </p>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>The Night Train to Nani’s</h1>
        <p className="lede">Starring {name}. The first pages are free. The rest of the berth is in the printable pack.</p>

        <article className="spread">
          <h2>The platform</h2>
          <p>
            {name} held a blue sweater in one hand and a mango in the other. The train was late, which at this station meant it was thinking about it. Amma checked the ticket twice. The mango was not on the ticket. It came anyway.
          </p>
        </article>
        <article className="spread">
          <h2>Berth 36</h2>
          <p>
            The berth smelled like steel and someone else’s oranges. {name} put the mango under the pillow, which is not where mangoes go, and watched the lights of the town turn into a long dotted line. A boy in the next berth was already asleep with his shoes on.
          </p>
        </article>
        <article className="spread">
          <h2>Sometime after the bridge</h2>
          <p>
            The train slowed for a river. {name} woke up because the mango had rolled into the aisle, and a kind uncle two seats down rolled it back without a speech. Outside, the fields were the colour of haldi in a dark kitchen.
          </p>
        </article>
        <p className="more-note">
          In the morning Nani is on the platform with a steel tiffin that is heavier than it looks. That page, and the printable copy with {name} on the cover, is in the pack.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" href={`/make?name=${encodeURIComponent(name)}&pack=story`}>
            Put {name} on the cover
          </Link>
          <Link className="btn btn-ghost" href="/shop/night-train">
            See the printable
          </Link>
        </div>
      </div>
    </section>
  );
}
