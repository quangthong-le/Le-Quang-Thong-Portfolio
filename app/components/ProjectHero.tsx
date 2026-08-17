"use client";

import Link from "next/link";
import type { ProjectHero as ProjectHeroContent } from "@/src/content/projects";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function ProjectHero({ hero, slug }: { hero: ProjectHeroContent; slug: string }) {
  const { language } = usePortfolioPreferences();

  const localizedBySlug: Record<string, { back: string; eyebrow: string; title: string; lead: string; facts: Array<{ label: string; value: string }> }> = {
    "pro-caphe": {
      back: "← Quay lại dự án",
      eyebrow: "Dự án nổi bật · Pro Cà Phê",
      title: "Biến khả năng hiển thị trên tìm kiếm thành lộ trình rõ ràng hơn đến sản phẩm và nhu cầu kinh doanh",
      lead:
        "Pro Cà Phê đã tích lũy lượng truy cập từ tìm kiếm và một kho nội dung lớn, nhưng website không còn phản ánh đúng định vị thương hiệu mà nó muốn hướng tới. Tôi dẫn dắt kiểm toán nội dung, sắp xếp thông tin và thiết kế lại UX/UI, sau đó hợp tác với bộ phận IT để đưa trải nghiệm mới lên trực tiếp.",
      facts: [
        { label: "Vai trò", value: "Chiến lược SEO, kiến trúc thông tin & UX/UI" },
        { label: "Phạm vi", value: "Kiểm toán nội dung, SEO on-page và kỹ thuật, UX/UI, QA triển khai" },
        { label: "Hành động với nội dung", value: "872 mục bị xóa, hợp nhất hoặc cập nhật" },
        { label: "Tình trạng", value: "Đang hoạt động; đo lường sau ra mắt đang tiếp tục" },
      ],
    },
    "multi-site-seo-growth": {
      back: "← Quay lại dự án",
      eyebrow: "SEO đa site · Sáu website",
      title: "Quản lý SEO trên sáu website, mỗi website theo hướng riêng",
      lead:
        "Tôi xây dựng và quản lý một nền tảng WordPress chung cho sáu website chuyên ngành, sau đó tùy chỉnh nội dung, hình ảnh, cấu trúc và trọng tâm chủ đề cho từng site. Công việc của tôi bao gồm nghiên cứu, cấu hình WordPress, sản xuất nội dung, SEO on-page và kỹ thuật, liên kết nội bộ, lập chỉ mục và giám sát Google Search Console.",
      facts: [
        { label: "Vai trò", value: "SEO và vận hành website từ đầu đến cuối" },
        { label: "Phạm vi", value: "Sáu website chuyên ngành" },
        { label: "Nền tảng", value: "WordPress" },
        { label: "Bằng chứng", value: "Ảnh chụp Google Search Console trong ba tháng" },
      ],
    },
    "wordpress-ecommerce-deployment": {
      back: "← Quay lại dự án",
      eyebrow: "WordPress, thương mại điện tử và SEO",
      title: "Ra mắt một website thương mại điện tử khác biệt từ nền tảng có thể tái sử dụng",
      lead:
        "Tôi sử dụng một nền tảng WordPress có thể tái sử dụng để đẩy nhanh quá trình xây dựng, sau đó thay đổi nội dung và hình ảnh cần thiết, điều chỉnh cách trình bày, cấu hình và kiểm tra trải nghiệm thương mại điện tử, hoàn tất cài đặt SEO và đưa website mới ra mắt.",
      facts: [
        { label: "Vai trò", value: "Cài đặt WordPress và triển khai SEO" },
        { label: "Nền tảng", value: "WordPress và WooCommerce" },
        { label: "Di chuyển", value: "All-in-One WP Migration" },
        { label: "Phạm vi", value: "Di chuyển, khác biệt hóa, kiểm tra cửa hàng, SEO và ra mắt" },
      ],
    },
  };

  const localized =
    language === "vi"
      ? localizedBySlug[slug] ?? {
          back: "Back to selected work",
          eyebrow: hero.eyebrow,
          title: hero.title,
          lead: hero.lead,
          facts: hero.facts,
        }
      : {
          back: "Back to selected work",
          eyebrow: hero.eyebrow,
          title: hero.title,
          lead: hero.lead,
          facts: hero.facts,
        };

  return (
    <header className="case-study-hero shell">
      <Link className="case-study-back" href="/#work">
        {localized.back}
      </Link>
      <p className="case-study-eyebrow">{localized.eyebrow}</p>
      <h1>{localized.title}</h1>
      <p className="case-study-lead">{localized.lead}</p>
      <dl className="project-facts">
        {localized.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
