import Link from "next/link";
import { HeroArt, TrainScene } from "@/components/hero-art";
import { Showcase } from "@/components/showcase";
import { CategoryGrid, Fold, MiniSheet, ProductCard, currentSale } from "@/components/ui";
import { freshSlugs, getProduct, payPrice, posts, rupee } from "@/lib/catalog";
import { questions as faqs } from "@/lib/faq";

export default function HomePage() {
  const onSale = currentSale();
  const fresh = freshSlugs.map((slug) => getProduct(slug)).filter((item) => item !== undefined);
  const namePack = getProduct("name-pack");
  const story = getProduct("night-train");
  const from = namePack ? rupee(payPrice(namePack, onSale)) : "₹175";

  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>
              Little pages.
              <br />
              Big days.
            </h1>
            <p className="lede">
              Printables for school, festivals, weddings, and the monthly hisaab. Packs with a child’s name, in English or Hindi, ready in about a minute.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-joy btn-lg" href="/make">
                Make a pack with their name
              </Link>
              <Link className="btn btn-ghost btn-lg" href="/shop">
                Shop bundles
              </Link>
            </div>
            <p className="hero-note">
              <MiniSheet />
              <span>
                Named packs from {from}
                {onSale ? " this season" : ""}. Instant download, nothing to ship. Print at home or at the xerox shop.
              </span>
            </p>
          </div>
          <HeroArt />
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <h2>New: a story starring your child</h2>
            <p className="lede">
              The Night Train to Nani’s. A mango in the bag, a blue sweater, and a berth by the window. Read the first pages here. The printable copy puts their name on the cover.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" href="/stories/night-train">
                Read the first pages
              </Link>
              <Link className="btn btn-ghost" href="/shop/night-train">
                {story ? `Whole book ${rupee(payPrice(story, onSale))}` : "See the book"}
              </Link>
            </div>
          </div>
          <figure className="polaroid">
            <div className="frame">
              <TrainScene />
            </div>
            <figcaption>The night train, after dinner</figcaption>
          </figure>
        </div>
      </section>

      <section className="band-paper band-rule">
        <div className="wrap">
          <div className="section-head">
            <h2>See exactly what you will print</h2>
            <p>No guessing. These are A4 pages, the way they come out of the printer. Pick one.</p>
          </div>
          <Showcase />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Find your kind of day</h2>
            <p>Pick the corner of the house that needs a page, then print your way to calm.</p>
          </div>
          <CategoryGrid />
        </div>
      </section>

      <section className="band-butter band-rule">
        <div className="wrap split">
          <div>
            <h2>Make it with their name</h2>
            <p className="lede">
              Type a first name, pick English or Hindi, and get a tracing page in about a minute. For bedtime, a quiet afternoon, or the week school starts.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-joy" href="/make">
                Make their pack
              </Link>
              <Link className="btn btn-ghost" href="/stories/night-train">
                Try the story
              </Link>
            </div>
            <p className="hero-note">
              <span>First name only. It lives in the link you open. We do not save it.</span>
            </p>
          </div>
          <div className="sheet sheet-card" style={{ ["--bg" as string]: "var(--paper)" }}>
            <Fold />
            <p className="hint">Trace your name</p>
            <div className="trace-line" style={{ fontSize: 48, marginTop: 12 }}>
              Aanya
            </div>
            <p>A is for auto. Mango in the corner.</p>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Fresh off the printer</h2>
            <p>The binder, the hisaab, and the school kit. The three pages people ask for when the month gets full.</p>
          </div>
          <div className="products">
            {fresh.map((product) => (
              <ProductCard key={product.slug} product={product} onSale={onSale} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>How it works</h2>
          </div>
          <ol className="steps">
            <li>
              <h3>Pick the pages</h3>
              <p>School, a festival, the hisaab, or a wedding week. Or a pack with their name on it.</p>
            </li>
            <li>
              <h3>Print the sample today</h3>
              <p>
                UPI checkout is not on this preview, so you are not charged. Every pack has a real A4 sample. The full PDF will arrive on WhatsApp and email once checkout is on.
              </p>
            </li>
            <li>
              <h3>Print and use it</h3>
              <p>At home, or at the xerox shop. Ask for A4. If they shrug, say fit to page.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="band-sage band-rule">
        <div className="wrap split">
          <div>
            <h2>Try a free weekly tiffin planner</h2>
            <p className="lede">
              Breakfast, the school box, and dinner, on one page. No email. The A4 page opens here.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-ink" href="/print/tiffin">
                Open the planner
              </Link>
            </div>
            <p className="hero-note">
              <span>Print it, stick it on the fridge, fill it on Sunday night.</span>
            </p>
          </div>
          <div className="sheet sheet-card">
            <Fold />
            <h3>This week’s tiffin</h3>
            <div className="meal">
              <span>Mon</span><span />
              <span>Tue</span><span />
              <span>Wed</span><span />
              <span>Thu</span><span />
              <span>Fri</span><span />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Guides for full houses</h2>
            <p>Short notes on printing, weddings, and a hisaab that can survive a festival.</p>
          </div>
          <div className="guides">
            {posts.map((post) => (
              <Link key={post.slug} className="guide" href={`/blog/${post.slug}`}>
                <h3>{post.title}</h3>
                <p>{post.dek}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Good questions</h2>
          </div>
          <div className="faq">
            {faqs.slice(0, 4).map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <div><p>{item.a}</p></div>
              </details>
            ))}
          </div>
          <p style={{ marginTop: 16 }}>
            <Link href="/faq">All the questions</Link>
          </p>
        </div>
      </section>
    </>
  );
}
