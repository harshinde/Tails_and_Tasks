import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/catalog";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Guide" };
  return { title: post.title, description: post.dek };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="page">
      <div className="wrap prose">
        <p className="crumbs">
          <Link href="/blog">Guides</Link>
        </p>
        <h1>{post.title}</h1>
        <p>
          {post.date} · {post.minutes} min read
        </p>
        <PostBody slug={slug} />
      </div>
    </article>
  );
}

function PostBody({ slug }: { slug: string }) {
  if (slug === "print-a4-at-the-xerox-shop") {
    return (
      <>
        <p>
          Take the PDF on your phone. At the counter, say A4, actual size, black and white unless the page is a cover. If they only have a fit-to-page button, use it. The margins are wide enough to survive a small crop.
        </p>
        <p>Ask for 80 or 100 gsm if you will write on it. Tracing pages like something a pencil can feel. A hisaab can live on ordinary copier paper.</p>
        <h2>Before you leave the shop</h2>
        <ul>
          <li>Check the dog-ear is still a triangle, not sliced off.</li>
          <li>Check the last line of a checklist is on the page.</li>
          <li>If the type looks soft, it was shrunk. Ask them to print again at actual size.</li>
        </ul>
        <p>
          Or print at home. The free tiffin planner is a good test page: <Link href="/print/tiffin">open it</Link>.
        </p>
      </>
    );
  }
  if (slug === "a-shaadi-month-on-one-page") {
    return (
      <>
        <p>
          A wedding month fails in the gaps between events, not inside them. Write twelve lines. If a line does not have a person next to it, it is a wish, not a plan.
        </p>
        <ol>
          <li>The date everyone agrees is the wedding day.</li>
          <li>The other events, each with a start time.</li>
          <li>Who holds the guest list.</li>
          <li>Advances already paid, and to whom.</li>
          <li>The outfit that still needs a tailor.</li>
          <li>Jewellery, and who is carrying it that day.</li>
          <li>Stay for people coming from another city.</li>
          <li>Shagun envelopes, counted before the morning.</li>
          <li>The meal that has a number, not a mood.</li>
          <li>A quiet hour that is not available for errands.</li>
          <li>The morning-of page, which should fit on a card.</li>
          <li>Who takes the binder home afterwards.</li>
        </ol>
        <p>
          The full set, with a page per event, is the <Link href="/shop/shaadi-binder">Shaadi Binder</Link>.
        </p>
      </>
    );
  }
  return (
    <>
      <p>
        Festival spending is not a surprise if it has its own line. The mistake is hiding it inside kirana, and then wondering why the month looks careless.
      </p>
      <p>On the hisaab page, write four numbers before the shopping trip:</p>
      <ul>
        <li>What must leave the account anyway: rent, fees, EMIs.</li>
        <li>Kirana, at a normal week’s size, not a festive one.</li>
        <li>The festival line. Gifts, clothes, sweets, travel. One number.</li>
        <li>What has to be left on the morning after.</li>
      </ul>
      <p>
        If the festival line is larger than you wanted, that is the page doing its job. Shrink the list before you leave, not after. The <Link href="/shop/monthly-hisaab">monthly hisaab</Link> has that line on every month, including the quiet ones, so April does not inherit December.
      </p>
    </>
  );
}
