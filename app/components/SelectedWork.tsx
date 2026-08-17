"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredProjects, type PortfolioProject } from "@/src/content/projects";
import { siteContent } from "@/src/content/site";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const { card } = project;
  const { language } = usePortfolioPreferences();

  const localizedCardBySlug: Record<string, { category: string; title: string; description: string; ctaLabel: string }> = {
    "pro-caphe": {
      category: "Chiến lược SEO, kiểm toán nội dung và UX/UI",
      title: "Xây dựng lại Pro Cà Phê từ khám phá nội dung đến yêu cầu mua hàng",
      description:
        "Pro Cà Phê cần nhiều hơn một bản làm mới về hình ảnh. Tôi kiểm toán 872 mục cũ, tái cấu trúc website và dẫn dắt quá trình thiết kế UX/UI trong suốt giai đoạn ra mắt.",
      ctaLabel: "Xem dự án",
    },
    "multi-site-seo-growth": {
      category: "SEO đa site và WordPress",
      title: "Quản lý SEO cho sáu website chuyên ngành",
      description:
        "Tôi xử lý nghiên cứu, lên kế hoạch nội dung, xuất bản trên WordPress, kiểm tra kỹ thuật, lập chỉ mục và theo dõi Google Search Console trên sáu website.",
      ctaLabel: "Xem dự án",
    },
    "wordpress-ecommerce-deployment": {
      category: "Ra mắt cửa hàng WordPress",
      title: "Chuẩn bị một cửa hàng WordPress để ra mắt",
      description:
        "Tôi điều chỉnh nội dung và hình ảnh của website, kiểm tra cấu hình WooCommerce và SEO, đồng thời hoàn tất kiểm tra trải nghiệm trên thiết bị di động và trước khi ra mắt.",
      ctaLabel: "Xem dự án",
    },
  };

  const localizedCard =
    language === "vi"
      ? localizedCardBySlug[project.slug] ?? {
          category: card.category,
          title: card.title,
          description: card.description,
          ctaLabel: card.ctaLabel,
        }
      : {
          category: card.category,
          title: card.title,
          description: card.description,
          ctaLabel: card.ctaLabel,
        };

  return (
    <article className={`work-card work-card-${index + 1}`}>
      <Link href={`/work/${project.slug}`} className="work-card-link">
        <figure
          className={`work-card-image${card.image.presentation === "evidence" ? " work-card-image-evidence" : ""}`}
        >
          <Image
            src={card.image.src}
            alt={card.image.alt}
            fill
            quality={88}
            sizes={
              index === 0
                ? "(max-width: 720px) 100vw, (max-width: 1050px) 58vw, 680px"
                : "(max-width: 520px) 100vw, (max-width: 720px) 50vw, (max-width: 1050px) 42vw, 540px"
            }
            style={{ objectFit: "cover", objectPosition: "center top" }}
          />
        </figure>
        <div className="work-card-body">
          <p className="work-card-category">{localizedCard.category}</p>
          <h3>{localizedCard.title}</h3>
          <p>{localizedCard.description}</p>
          <span className="text-link">{localizedCard.ctaLabel}</span>
        </div>
      </Link>
    </article>
  );
}

export function SelectedWork() {
  const { language } = usePortfolioPreferences();

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-intro">
          <h2 id="work-title">
            {language === "vi" ? "Dự án tiêu biểu" : siteContent.selectedWork.heading}
          </h2>
          <p>
            {language === "vi"
              ? "Những dự án này cho thấy cách tôi xử lý kiểm toán nội dung, tối ưu SEO đa site và triển khai website WordPress từ lên kế hoạch đến hoàn thiện."
              : siteContent.selectedWork.introduction}
          </p>
        </div>
        <div className="work-grid">
          {featuredProjects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
