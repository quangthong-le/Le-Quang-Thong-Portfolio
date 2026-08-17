"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/src/content/site";
import { MobileNavigation } from "./MobileNavigation";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

const navigationLabels = {
  en: {
    about: "About",
    work: "Work",
    insights: "Insights",
    capabilities: "Capabilities",
    contact: "Contact",
  },
  vi: {
    about: "Giới thiệu",
    work: "Dự án",
    insights: "Bài viết",
    capabilities: "Năng lực",
    contact: "Liên hệ",
  },
} as const;

export function Header() {
  const { language, theme, toggleLanguage, toggleTheme } = usePortfolioPreferences();
  const { navigation } = siteContent;
  const [isClient, setIsClient] = useState(false);

  // Hydration fix: setState in effect is needed to resolve mismatch between server (default language) and client (stored language preference)
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Use default English labels on server, translated labels after mount on client
  const currentLanguage = isClient ? language : "en";

  const translatedNavigation = navigation.map((item) => {
    const key = item.href.replace("/", "").replace("#", "") || "about";
    const label = navigationLabels[currentLanguage][key as keyof (typeof navigationLabels)["en"]] ?? item.label;

    return {
      ...item,
      label,
    };
  });

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <nav className="primary-nav" aria-label="Primary navigation" suppressHydrationWarning>
          {translatedNavigation.map((item) => (
            <a
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions" aria-label="Interface preferences">
          <button
            type="button"
            className="header-toggle header-toggle--lang"
            onClick={toggleLanguage}
            aria-label={language === "en" ? "Chuyển sang tiếng Việt" : "Switch to English"}
            title={language === "en" ? "Chuyển sang tiếng Việt" : "Switch to English"}
          >
            {language === "en" ? "VI" : "EN"}
          </button>
          <button
            type="button"
            className="header-toggle header-toggle--theme"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Bật chế độ tối" : "Bật chế độ sáng"}
            title={theme === "light" ? "Bật chế độ tối" : "Bật chế độ sáng"}
          >
            {theme === "light" ? "☾" : "☀"}
          </button>
        </div>

        <MobileNavigation
          navigation={translatedNavigation}
          language={language}
          theme={theme}
          onToggleLanguage={toggleLanguage}
          onToggleTheme={toggleTheme}
        />
      </div>
    </header>
  );
}
