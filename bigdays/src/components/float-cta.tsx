"use client";

import { useEffect, useState } from "react";
import { Sparkle } from "@/components/ui";

export function FloatCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <a className="float-cta btn btn-joy" href="/make">
      <Sparkle />
      Make a pack with their name
    </a>
  );
}
