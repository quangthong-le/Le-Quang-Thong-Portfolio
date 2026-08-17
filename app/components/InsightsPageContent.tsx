"use client";

import { englishInsights, vietnameseInsights } from "@/src/content/insights";
import { usePortfolioPreferences } from "./usePortfolioPreferences";
import { InsightCard } from "./InsightCard";

export function InsightsPageContent() {
  const { language } = usePortfolioPreferences();

  const localized =
    language === "vi"
      ? {
          eyebrow: "Bài viết được chọn",
          title: "Bài viết",
          intro:
            "Các bài viết dài và nội dung sản phẩm bổ trợ cho công việc SEO của tôi, cho thấy cách tôi tổ chức thông tin xoay quanh chủ đề, nhu cầu người đọc và ý định tìm kiếm.",
          vietnameseTitle: "Bài viết tiếng Việt",
          vietnameseDescription:
            "Mười bài viết dài và hai trang sản phẩm đang chạy trên các chủ đề thực phẩm, du lịch, công nghệ, game, giải trí và cà phê.",
          englishTitle: "Bài viết tiếng Anh",
          englishDescription:
            "Sáu mẫu viết dài về công nghệ, ứng dụng di động và đánh giá sản phẩm.",
        }
      : {
          eyebrow: "Selected writing",
          title: "Insights",
          intro:
            "Long-form articles and product content that complement my SEO work, showing how I structure information around a topic, reader need, and search intent.",
          vietnameseTitle: "Vietnamese writing",
          vietnameseDescription:
            "Ten full-length articles and two live product pages across food, travel, technology, gaming, entertainment, and coffee.",
          englishTitle: "English writing",
          englishDescription:
            "Six full-length writing samples across technology, mobile apps, and product reviews.",
        };

  return (
    <main id="main-content" className="insights-index-page">
      <header className="insights-index-hero shell">
        <p className="insight-eyebrow">{localized.eyebrow}</p>
        <h1>{localized.title}</h1>
        <p>{localized.intro}</p>
      </header>

      <section className="insights-collection shell" aria-labelledby="vietnamese-content-title">
        <div className="insights-collection-heading">
          <p className="insight-collection-number">01</p>
          <div>
            <h2 id="vietnamese-content-title">{localized.vietnameseTitle}</h2>
            <p>{localized.vietnameseDescription}</p>
          </div>
        </div>
        <div className="insight-grid">
          {vietnameseInsights.map((insight, index) => (
            <InsightCard insight={insight} index={index} key={insight.slug} />
          ))}
        </div>
      </section>

      <section className="insights-collection shell" aria-labelledby="english-content-title">
        <div className="insights-collection-heading">
          <p className="insight-collection-number">02</p>
          <div>
            <h2 id="english-content-title">{localized.englishTitle}</h2>
            <p>{localized.englishDescription}</p>
          </div>
        </div>
        <div className="insight-grid">
          {englishInsights.map((insight, index) => (
            <InsightCard
              insight={insight}
              index={vietnameseInsights.length + index}
              key={insight.slug}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
