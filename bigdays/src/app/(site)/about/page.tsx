import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Bigdays is a small paper studio. A4 pages for school, festivals, weddings, and the monthly hisaab.",
};

export default function AboutPage() {
  return (
    <section className="page">
      <div className="wrap prose">
        <h1>A paper studio for full houses</h1>
        <p>
          Bigdays makes printables for the days that actually fill an Indian house. School starting, a festival that takes the week, a wedding that is six events, and the hisaab that has to survive all three.
        </p>
        <p>
          The pages are A4. They are meant for a home printer or the xerox shop on the corner, not for a studio and not for a courier. If a page cannot be used the day you print it, it does not belong here.
        </p>
        <h2>How the pages should feel</h2>
        <p>
          Like a sheet on the kitchen table. Thick ink line, a folded corner, cream paper, one warm red for the thing you can press. No costume patterns. A marigold is allowed on a festival page. It is not the wallpaper.
        </p>
        <p>
          Names can be in English or Hindi. Type the name the child is learning to write. We do not keep it.
        </p>
        <p>
          <Link href="/shop">Shop the bundles</Link>
          {" · "}
          <Link href="/make">Make a pack with their name</Link>
        </p>
      </div>
    </section>
  );
}
