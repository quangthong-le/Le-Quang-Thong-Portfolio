"use client";

import { useEffect, useRef } from "react";
import type { NavigationItem } from "@/src/content/site";

export function MobileNavigation({
  navigation,
}: {
  navigation: readonly NavigationItem[];
}) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const summaryRef = useRef<HTMLElement>(null);

  function closeMenu() {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !detailsRef.current?.open) {
        return;
      }

      event.preventDefault();
      detailsRef.current.open = false;
      summaryRef.current?.focus({ preventScroll: true });
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <details className="mobile-nav" ref={detailsRef}>
      <summary ref={summaryRef}>Menu</summary>
      <nav aria-label="Mobile navigation">
        {navigation.map((item) => (
          <a href={`/${item.href}`} key={item.href} onClick={closeMenu}>
            {item.label}
          </a>
        ))}
      </nav>
    </details>
  );
}
