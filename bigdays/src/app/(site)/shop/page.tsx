import type { Metadata } from "next";
import { ShopBrowser } from "@/components/shop-browser";
import { currentSale } from "@/components/ui";
import { products, type Category } from "@/lib/catalog";

const cats = new Set<Category>(["school", "festivals", "hisaab", "shaadi", "named"]);

function initialCat(value: string | undefined): "all" | Category {
  if (value && cats.has(value as Category)) return value as Category;
  return "all";
}

export const metadata: Metadata = {
  title: "Shop all",
  description: "A4 printables for school, festivals, the monthly hisaab, and shaadi week.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const onSale = currentSale();
  return (
    <section className="page">
      <div className="wrap">
        <div className="shop-head">
          <h1>All bundles</h1>
          <p className="lede" style={{ marginTop: 0 }}>
            Pages for the life that is actually on the calendar. A4. Nothing to ship.
          </p>
        </div>
        <ShopBrowser key={initialCat(cat)} products={products} onSale={onSale} initial={initialCat(cat)} />
      </div>
    </section>
  );
}
