"use client";

import { useCallback, useLayoutEffect, useState } from "react";

export type PortfolioLanguage = "en" | "vi";
export type PortfolioTheme = "light" | "dark";

type PortfolioPreferences = {
  language: PortfolioLanguage;
  theme: PortfolioTheme;
};

const LANGUAGE_KEY = "portfolio-language";
const THEME_KEY = "portfolio-theme";
const EVENT_NAME = "portfolio-preferences-change";
const DEFAULT_PREFERENCES: PortfolioPreferences = { language: "en", theme: "light" };

function readPreferences(): PortfolioPreferences {
  if (typeof window === "undefined") {
    return DEFAULT_PREFERENCES;
  }

  const storedLanguage = window.localStorage.getItem(LANGUAGE_KEY) as PortfolioLanguage | null;
  const storedTheme = window.localStorage.getItem(THEME_KEY) as PortfolioTheme | null;
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  return {
    language: storedLanguage === "vi" ? "vi" : "en",
    theme: storedTheme === "dark" || (!storedTheme && prefersDark) ? "dark" : "light",
  };
}

function emitPreferences(preferences: PortfolioPreferences) {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(
    new CustomEvent<PortfolioPreferences>(EVENT_NAME, {
      detail: preferences,
    }),
  );
}

export function usePortfolioPreferences() {
  const [preferences, setPreferences] = useState<PortfolioPreferences>(DEFAULT_PREFERENCES);

  useLayoutEffect(() => {
    const apply = () => {
      const next = readPreferences();
      setPreferences(next);
      document.documentElement.lang = next.language;
      document.documentElement.dataset.theme = next.theme;
      document.documentElement.style.colorScheme = next.theme;
    };

    const onPreferencesChange = (event: Event) => {
      const detail = (event as CustomEvent<PortfolioPreferences>).detail;
      if (detail) {
        setPreferences(detail);
        document.documentElement.lang = detail.language;
        document.documentElement.dataset.theme = detail.theme;
        document.documentElement.style.colorScheme = detail.theme;
      }
    };

    apply();
    window.addEventListener(EVENT_NAME, onPreferencesChange);
    window.addEventListener("storage", apply);

    return () => {
      window.removeEventListener(EVENT_NAME, onPreferencesChange);
      window.removeEventListener("storage", apply);
    };
  }, []);

  const updatePreferences = useCallback((next: Partial<PortfolioPreferences>) => {
    const resolved = { ...readPreferences(), ...next };

    window.localStorage.setItem(LANGUAGE_KEY, resolved.language);
    window.localStorage.setItem(THEME_KEY, resolved.theme);
    document.documentElement.lang = resolved.language;
    document.documentElement.dataset.theme = resolved.theme;
    document.documentElement.style.colorScheme = resolved.theme;
    setPreferences(resolved);
    emitPreferences(resolved);
  }, []);

  const toggleLanguage = useCallback(() => {
    updatePreferences({ language: preferences.language === "en" ? "vi" : "en" });
  }, [preferences.language, updatePreferences]);

  const toggleTheme = useCallback(() => {
    updatePreferences({ theme: preferences.theme === "light" ? "dark" : "light" });
  }, [preferences.theme, updatePreferences]);

  return {
    language: preferences.language,
    theme: preferences.theme,
    setLanguage: (language: PortfolioLanguage) => updatePreferences({ language }),
    setTheme: (theme: PortfolioTheme) => updatePreferences({ theme }),
    toggleLanguage,
    toggleTheme,
  };
}
