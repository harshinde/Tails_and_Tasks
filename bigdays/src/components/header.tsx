"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, Sparkle } from "@/components/ui";

const links = [
  { href: "/shop", label: "Shop all" },
  { href: "/stories", label: "Story shelf" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function Header() {
  const path = usePathname();

  return (
    <header className="site-header">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap nav">
        <Logo />
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.map((link) => {
              const current = path === link.href || path.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link href={link.href} aria-current={current ? "page" : undefined}>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link className="btn btn-joy" href="/make">
          <Sparkle />
          Make a pack
        </Link>
      </div>
    </header>
  );
}
