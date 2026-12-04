import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PriceTag, currentSale } from "@/components/ui";
import { getProduct, products, whatsAppOrder } from "@/lib/catalog";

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
  return { title: product ? `Order ${product.title}` : "Order" };
}

export default async function CheckoutPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const onSale = currentSale();

  return (
    <section className="page">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <p className="crumbs">
          <Link href={`/shop/${product.slug}`}>{product.title}</Link>
        </p>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)" }}>Your pages</h1>
        <div style={{ marginTop: 16 }}>
          <PriceTag product={product} onSale={onSale} large />
        </div>
        <div className="callout" style={{ marginTop: 22 }}>
          <p>
            UPI and card checkout is not switched on in this preview, so you will not be charged. The sample page is real. Print it on A4 today. When checkout is on, the full PDF will also arrive on WhatsApp and email.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="btn btn-joy" href={`/print/${product.sample}`}>
            Print the sample
          </Link>
          <a className="btn btn-ghost" href={whatsAppOrder(product, onSale)}>
            Share the order on WhatsApp
          </a>
        </div>
        <h2 style={{ fontSize: 24, marginTop: 36 }}>In the full pack</h2>
        <ul className="inside">
          {product.inside.map((item) => (
            <li key={item}>
              <span className="checkdot" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
