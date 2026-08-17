"use client";

import Link from "next/link";
import { getProject } from "@/src/content/projects";
import { siteContent } from "@/src/content/site";
import { MediaLightbox } from "./MediaLightbox";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function SearchResultsSnapshot() {
  const { language } = usePortfolioPreferences();
  const project = getProject("multi-site-seo-growth");

  if (project?.status !== "published") {
    return null;
  }

  const evidence = project.sections.find(
    (section) => section.type === "evidence" && section.id === "search-evidence",
  );

  if (!evidence || evidence.type !== "evidence") {
    return null;
  }

  const items = evidence.items.map((item, index) => ({
    src: item.image.src,
    alt: item.image.alt,
    width: item.image.width,
    height: item.image.height,
    caption: `Site ${index + 1}`,
    previewObjectPosition: "50% 18%",
    previewTransform: "scale(1.22)",
  }));

  const localized =
    language === "vi"
      ? {
          heading: "Bằng chứng từ Google Search Console",
          copy:
            "Ba tháng dữ liệu từ sáu website chuyên ngành. Kết quả được hiển thị theo từng property mà không tổng hợp chung.",
          actionLabel: "Xem case study đa site",
        }
      : {
          heading: siteContent.searchSnapshot.heading,
          copy: siteContent.searchSnapshot.copy,
          actionLabel: siteContent.searchSnapshot.action.label,
        };

  return (
    <section className="search-snapshot" aria-labelledby="search-snapshot-title">
      <div className="shell">
        <div className="section-intro">
          <h2 id="search-snapshot-title">{localized.heading}</h2>
          <p>{localized.copy}</p>
        </div>
        <MediaLightbox
          items={items}
          galleryLabel="Google Search Console results across six websites"
        />
        <div className="snapshot-footer">
          <Link className="text-link" href={siteContent.searchSnapshot.action.href}>
            {localized.actionLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
