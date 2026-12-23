"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * The full Meta Pixel code is in the <head> (app/layout.tsx) and tracks the
 * PageView of the first page loaded. This component tracks a PageView for
 * every later client-side navigation (no full reload, so the <head> code does
 * not run again), e.g. order form -> /thank-you. It renders nothing.
 */
export default function MetaPixel() {
  const pathname = usePathname();
  const lastTracked = useRef(pathname);

  useEffect(() => {
    if (pathname === lastTracked.current) return;
    lastTracked.current = pathname;
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return null;
}
