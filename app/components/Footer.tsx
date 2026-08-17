"use client";

import { siteContent } from "@/src/content/site";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function Footer() {
  const { language } = usePortfolioPreferences();

  const role = language === "vi" ? "Chuyên gia SEO" : siteContent.person.role;

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} {siteContent.person.name}</p>
        <p>{role}</p>
      </div>
    </footer>
  );
}
