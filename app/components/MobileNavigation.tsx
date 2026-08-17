"use client";

import { useEffect, useRef } from "react";
import type { NavigationItem } from "@/src/content/site";

export function MobileNavigation({
  navigation,
  language,
  theme,
  onToggleLanguage,
  onToggleTheme,
}: {
  navigation: readonly NavigationItem[];
  language: "en" | "vi";
  theme: "light" | "dark";
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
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
          <a
            href={item.href.startsWith("#") ? `/${item.href}` : item.href}
            key={item.href}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <div className="mobile-nav-actions">
          <button
            type="button"
            className="header-toggle header-toggle--lang"
            onClick={() => {
              onToggleLanguage();
              closeMenu();
            }}
            aria-label={language === "en" ? "Chuyển sang tiếng Việt" : "Switch to English"}
          >
            {language === "en" ? "VI" : "EN"}
          </button>
          <button
            type="button"
            className="header-toggle header-toggle--theme"
            onClick={() => {
              onToggleTheme();
              closeMenu();
            }}
            aria-label={theme === "light" ? "Bật chế độ tối" : "Bật chế độ sáng"}
          >
            {theme === "light" ? "☾" : "☀"}
          </button>
        </div>
      </nav>
    </details>
  );
}
