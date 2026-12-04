"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/ui";
import type { Category, Product } from "@/lib/catalog";

const filters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "school", label: "School" },
  { id: "festivals", label: "Festivals" },
  { id: "hisaab", label: "Hisaab" },
  { id: "shaadi", label: "Shaadi" },
  { id: "named", label: "Named" },
];

export function ShopBrowser({
  products,
  onSale,
  initial,
}: {
  products: Product[];
  onSale: boolean;
  initial: "all" | Category;
}) {
  const [filter, setFilter] = useState(initial);

  const visible = useMemo(
    () => (filter === "all" ? products : products.filter((product) => product.category === filter)),
    [filter, products],
  );

  return (
    <>
      <div className="filters" role="toolbar" aria-label="Filter packs">
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={filter === item.id}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="products">
        {visible.map((product) => (
          <ProductCard key={product.slug} product={product} onSale={onSale} />
        ))}
      </div>
    </>
  );
}
