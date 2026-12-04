import Link from "next/link";
import {
  categoryCards,
  payPrice,
  rupee,
  saleIsOn,
  type Cover,
  type Doodle,
  type Product,
} from "@/lib/catalog";

const coverVar: Record<Cover, string> = {
  sage: "var(--sage)",
  butter: "var(--butter)",
  coral: "var(--coral)",
  paper: "var(--paper)",
};

export function Fold() {
  return (
    <svg className="fold" viewBox="0 0 60 60" aria-hidden="true">
      <path d="M3 0 V44 Q3 57 16 57 H60 Z" />
    </svg>
  );
}

export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 80" aria-hidden="true">
      <path
        d="M8 6 H40 L56 22 V70 Q56 76 50 76 H8 Q2 76 2 70 V12 Q2 6 8 6 Z"
        fill="#8EAE8A"
        stroke="#2A2623"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M40 6 V18 Q40 22 44 22 H56 Z" fill="#F2C84B" stroke="#2A2623" strokeWidth="3" />
      <path
        d="M16 48 Q32 62 48 48"
        fill="none"
        stroke="#2A2623"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Bigdays home">
      <LogoMark />
      <span>
        Big<span className="joy">days</span>
      </span>
    </Link>
  );
}

export function Sparkle() {
  return (
    <svg className="sparkle" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z"
        fill="#F2C84B"
        stroke="#2A2623"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MiniSheet() {
  return (
    <svg width="22" height="28" viewBox="0 0 64 80" aria-hidden="true">
      <path
        d="M6 4 H40 L58 22 V72 Q58 78 52 78 H6 Q0 78 0 72 V10 Q0 4 6 4 Z"
        fill="#8EAE8A"
        stroke="#2A2623"
        strokeWidth="4"
      />
      <path d="M40 4 V16 Q40 22 46 22 H58 Z" fill="#F2C84B" stroke="#2A2623" strokeWidth="4" />
    </svg>
  );
}

export function Doodle({ name }: { name: Doodle }) {
  const common = {
    className: "doodle",
    viewBox: "0 0 120 120",
    "aria-hidden": true as const,
    fill: "none",
    stroke: "#2A2623",
    strokeWidth: 5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="16" y="26" width="88" height="78" rx="12" fill="#FFF6EA" />
        <path d="M16 48 H104" />
        <path d="M38 16 V34 M82 16 V34" />
        <rect x="30" y="60" width="16" height="14" rx="3" fill="#E36B4F" strokeWidth="3" />
        <rect x="52" y="60" width="16" height="14" rx="3" strokeWidth="3" />
        <rect x="74" y="60" width="16" height="14" rx="3" strokeWidth="3" />
        <path d="M34 88 h14 M56 88 h14" strokeWidth="3" />
      </svg>
    );
  }
  if (name === "marigold") {
    return (
      <svg {...common}>
        <circle cx="60" cy="58" r="16" fill="#F2C84B" />
        <path d="M60 28 C78 34 84 50 74 62 C90 58 96 78 76 82 C86 98 64 108 56 90 C44 108 24 96 36 80 C16 74 24 54 42 58 C32 40 48 28 60 28 Z" fill="#E36B4F" />
        <path d="M60 90 V112" />
        <path d="M48 104 Q60 96 74 108" />
      </svg>
    );
  }
  if (name === "rupee") {
    return (
      <svg {...common}>
        <path d="M16 104 H104" />
        <rect x="22" y="68" width="18" height="36" rx="4" fill="#FFF6EA" />
        <rect x="50" y="48" width="18" height="56" rx="4" fill="#8EAE8A" />
        <rect x="78" y="32" width="18" height="72" rx="4" fill="#E36B4F" />
        <circle cx="36" cy="28" r="16" fill="#F2C84B" />
        <path d="M28 22 H44 M28 28 H42 M30 22 V36 M36 28 Q42 28 42 33 Q42 38 34 38 H28" strokeWidth="3" />
      </svg>
    );
  }
  if (name === "rings") {
    return (
      <svg {...common}>
        <circle cx="46" cy="70" r="24" />
        <circle cx="74" cy="70" r="24" />
        <path d="M78 40 l-4 -8 h10 Z" fill="#F2C84B" strokeWidth="4" />
        <circle cx="34" cy="36" r="8" fill="#E36B4F" strokeWidth="3" />
      </svg>
    );
  }
  if (name === "train") {
    return (
      <svg {...common}>
        <rect x="18" y="48" width="70" height="36" rx="10" fill="#FFF6EA" />
        <rect x="28" y="58" width="18" height="14" rx="3" fill="#8EAE8A" strokeWidth="3" />
        <rect x="52" y="58" width="18" height="14" rx="3" fill="#F2C84B" strokeWidth="3" />
        <path d="M88 56 H104 V78 H88" />
        <circle cx="36" cy="92" r="8" fill="#2A2623" />
        <circle cx="74" cy="92" r="8" fill="#2A2623" />
        <path d="M24 40 H70" strokeWidth="4" />
      </svg>
    );
  }
  if (name === "tiffin") {
    return (
      <svg {...common}>
        <rect x="28" y="28" width="64" height="18" rx="6" fill="#F2C84B" />
        <rect x="24" y="48" width="72" height="22" rx="6" fill="#8EAE8A" />
        <rect x="24" y="72" width="72" height="24" rx="6" fill="#E36B4F" />
        <path d="M46 28 V18 H74 V28" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M28 96 L78 24 L96 36 L46 108 L24 112 Z" fill="#F2C84B" />
      <path d="M78 24 L88 12" />
      <path d="M18 40 q10 -12 18 0 t18 0" stroke="#A33B2C" strokeWidth="4" />
    </svg>
  );
}

export function PriceTag({ product, onSale, large = false }: { product: Product; onSale: boolean; large?: boolean }) {
  const now = payPrice(product, onSale);
  return (
    <span className="price-row">
      {onSale ? <span className="badge">Season</span> : null}
      {onSale ? <span className="was">{rupee(product.price)}</span> : null}
      <span className={large ? "now" : onSale ? "now" : "now plain"}>{rupee(now)}</span>
    </span>
  );
}

export function ProductCard({ product, onSale }: { product: Product; onSale: boolean }) {
  return (
    <article className="product">
      <Link className="cover-link" href={`/shop/${product.slug}`}>
        <div className="sheet cover" style={{ ["--bg" as string]: coverVar[product.cover] }}>
          <Fold />
          <Doodle name={product.doodle} />
          <div>
            <div className="cover-title">{product.coverTitle}</div>
            <div className="cover-sub">{product.coverSub}</div>
          </div>
        </div>
      </Link>
      <div className="meta">
        <h3>
          <Link href={`/shop/${product.slug}`}>{product.title}</Link>
        </h3>
        <PriceTag product={product} onSale={onSale} />
      </div>
      <p className="blurb">{product.short}</p>
    </article>
  );
}

export function CategoryGrid() {
  return (
    <div className="cats">
      {categoryCards.map((card) => (
        <Link
          key={card.id}
          className="sheet cat"
          href={`/shop?cat=${card.id}`}
          style={{ ["--bg" as string]: coverVar[card.cover] }}
        >
          <Fold />
          <Doodle name={card.doodle} />
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </Link>
      ))}
    </div>
  );
}

export function SaleBar({ onSale }: { onSale: boolean }) {
  if (!onSale) return null;
  return (
    <div className="salebar">
      <span>
        <strong>Wedding season.</strong> Lower prices on every pack through 15 January.
      </span>
      <Link href="/shop/shaadi-binder">Shaadi binder</Link>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Little pages for school, festivals, weddings, and the monthly hisaab. Print them at home or at the xerox shop.</p>
          </div>
          <div>
            <h2>Shop</h2>
            <ul>
              <li><Link href="/shop?cat=school">School</Link></li>
              <li><Link href="/shop?cat=festivals">Festivals</Link></li>
              <li><Link href="/shop?cat=hisaab">Hisaab</Link></li>
              <li><Link href="/shop?cat=shaadi">Shaadi</Link></li>
              <li><Link href="/make">A pack with their name</Link></li>
            </ul>
          </div>
          <div>
            <h2>Help</h2>
            <ul>
              <li><Link href="/faq">Good questions</Link></li>
              <li><Link href="/blog/print-a4-at-the-xerox-shop">Printing on A4</Link></li>
              <li><Link href="/print/tiffin">Free tiffin planner</Link></li>
            </ul>
          </div>
          <div>
            <h2>Say hey</h2>
            <ul>
              <li><Link href="/about">About the studio</Link></li>
              <li><Link href="/stories/night-train">Read the night train</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© 2026 Bigdays. Made for kitchen tables.</div>
      </div>
    </footer>
  );
}

export function currentSale() {
  return saleIsOn();
}
