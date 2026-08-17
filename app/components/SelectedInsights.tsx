"use client";

import Link from "next/link";
import { featuredInsights } from "@/src/content/insights";
import { InsightCard } from "./InsightCard";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function SelectedInsights() {
  const { language } = usePortfolioPreferences();

  const localized =
    language === "vi"
      ? {
          heading: "Bài viết tiêu biểu",
          description:
            "Một số bài viết bằng tiếng Anh và tiếng Việt xoay quanh công nghệ, giáo dục theo hướng tìm kiếm, kiến thức cà phê và nội dung sản phẩm.",
          cta: "Xem tất cả bài viết",
        }
      : {
          heading: "Selected insights",
          description:
            "A selection of English and Vietnamese writing across technology, search-led education, coffee knowledge, and product content.",
          cta: "View all writing",
        };

  return (
    <section className="insights-section" id="insights" aria-labelledby="insights-title">
      <div className="shell">
        <div className="insights-heading">
          <div className="section-intro">
            <h2 id="insights-title">{localized.heading}</h2>
            <p>{localized.description}</p>
          </div>
          <Link className="text-link" href="/insights">
            {localized.cta}
          </Link>
        </div>
        <div className="insight-grid insight-grid--featured">
          {featuredInsights.map((insight, index) => (
            <InsightCard insight={insight} index={index} key={insight.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
