import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Doodle, Fold, PriceTag, ProductCard, currentSale } from "@/components/ui";
import { categoryCards, getProduct, products, whatsAppOrder, type Cover } from "@/lib/catalog";

const coverVar: Record<Cover, string> = {
  sage: "var(--sage)",
  butter: "var(--butter)",
  coral: "var(--coral)",
  paper: "var(--paper)",
};

const categoryLabel: Record<string, string> = {
  school: "School",
  festivals: "Festivals",
  hisaab: "Hisaab",
  shaadi: "Shaadi",
  named: "Named",
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Pack" };
  return { title: product.title, description: product.lede };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const onSale = currentSale();
  const related = products.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 3);
  const label = categoryLabel[product.category];
  const known = categoryCards.some((card) => card.id === product.category);

  return (
    <article className="pdp">
      <div className="wrap pdp-grid">
        <div className="sheet cover" style={{ ["--bg" as string]: coverVar[product.cover] }}>
          <Fold />
          <Doodle name={product.doodle} />
          <div>
            <div className="cover-title">{product.coverTitle}</div>
            <div className="cover-sub">{product.coverSub}</div>
          </div>
        </div>
        <div>
          <p className="crumbs">
            <Link href="/shop">Shop</Link>
            {known ? (
              <>
                {" / "}
                <Link href={`/shop?cat=${product.category}`}>{label}</Link>
              </>
            ) : (
              ` / ${label}`
            )}
          </p>
          <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>{product.title}</h1>
          <PriceTag product={product} onSale={onSale} large />
          <p className="desc">{product.lede}</p>
          <h2 style={{ fontSize: 22, marginTop: 28 }}>What’s inside</h2>
          <ul className="inside">
            {product.inside.map((item) => (
              <li key={item}>
                <span className="checkdot" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="buy">
            <Link className="btn btn-joy" href={`/checkout/${product.slug}`}>
              Continue
            </Link>
            <Link className="btn btn-ghost" href={`/print/${product.sample}`}>
              Print a sample page
            </Link>
          </div>
          {onSale ? (
            <p className="promo">
              Wedding season prices through 15 January. You can also{" "}
              <a href={whatsAppOrder(product, onSale)}>share this order on WhatsApp</a>.
            </p>
          ) : null}
          <ul className="facts">
            <li>{product.pages} pages</li>
            <li>A4</li>
            <li>Print at home or the xerox shop</li>
            <li>As many copies as you need</li>
            <li>Personal use</li>
          </ul>
        </div>
      </div>
      <div className="wrap peek">
        <h2 style={{ fontSize: 32, marginBottom: 16 }}>Peek inside</h2>
        <div className="peek-row">
          {product.inside.slice(0, 4).map((item) => (
            <div key={item} className="thumb">
              <strong>{item}</strong>
              <i />
              <i />
              <i />
              <i />
            </div>
          ))}
        </div>
      </div>
      {related.length > 0 ? (
        <div className="wrap" style={{ marginTop: 48 }}>
          <h2 style={{ fontSize: 32, marginBottom: 20 }}>You might also like</h2>
          <div className="products">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} onSale={onSale} />
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}
