"use client";

import { useEffect, useState } from "react";
import { LEAD_FORM_ID } from "@/lib/offer";

/** Mobile-only bottom bar that slides up once the visitor has scrolled past 12% of the page. */
export default function StickyOrderBar({ priceLabel }: { priceLabel: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollable > 0 && (window.scrollY / scrollable) * 100 > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`sticky-bar-simple${visible ? " show-sticky" : ""}`}>
      <div className="sticky-container-simple">
        <a className="sk-buy-btn" href={`#${LEAD_FORM_ID}`} tabIndex={visible ? undefined : -1}>
          <span className="btn-text">Order Now</span>
          <span className="btn-price"> {priceLabel}</span>
        </a>
      </div>
    </div>
  );
}
