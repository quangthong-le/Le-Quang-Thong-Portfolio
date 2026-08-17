"use client";

import Image from "next/image";
import { siteContent } from "@/src/content/site";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function Capabilities() {
  const { language } = usePortfolioPreferences();
  const { capabilities } = siteContent;

  const localized =
    language === "vi"
      ? {
          heading: "Năng lực",
          introduction:
            "Tôi kết hợp bốn lĩnh vực này để biến nghiên cứu tìm kiếm thành một website hoạt động tốt và có thể đo lường hiệu quả.",
          groups: [
            {
              title: "Nghiên cứu và lập kế hoạch SEO",
              description:
                "Khảo sát từ khóa và đối thủ, phân tích SERP cũng như ý định tìm kiếm, lập bản đồ từ khóa và xây dựng kế hoạch nội dung.",
            },
            {
              title: "Vận hành nội dung",
              description:
                "Kiểm toán nội dung, viết và chỉnh sửa theo chuẩn SEO, cập nhật nội dung, tối ưu liên kết nội bộ và xuất bản trên WordPress.",
            },
            {
              title: "Cấu trúc website và hành trình người dùng",
              description:
                "Sắp xếp thông tin, điều hướng, phân cấp trang, wireframe theo nội dung và lộ trình dẫn người dùng đến hành động.",
            },
            {
              title: "SEO kỹ thuật và triển khai",
              description:
                "Kiểm tra crawl và lập chỉ mục, chuyển hướng, sitemap, QA metadata, kiểm tra trải nghiệm trên mobile trước khi ra mắt và theo dõi GSC.",
            },
          ],
          toolsTitle: "Công cụ và nền tảng",
          toolsIntroduction:
            "Bộ công cụ thực tế hỗ trợ từ nghiên cứu, kiểm toán, xuất bản, đo lường đến di chuyển và ra mắt website.",
        }
      : {
          heading: capabilities.heading,
          introduction: capabilities.introduction,
          groups: capabilities.groups,
          toolsTitle: "Tools and platforms",
          toolsIntroduction: capabilities.toolsIntroduction,
        };

  return (
    <section className="capabilities-section" id="capabilities" aria-labelledby="capabilities-title">
      <div className="shell">
        <div className="section-intro">
          <h2 id="capabilities-title">{localized.heading}</h2>
          <p>{localized.introduction}</p>
        </div>
        <div className="capability-grid">
          {localized.groups.map((group, index) => (
            <article className="capability-group" key={group.title} aria-labelledby={`capability-${index}`}>
              <span className="capability-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 id={`capability-${index}`}>{group.title}</h3>
              <p>{group.description}</p>
            </article>
          ))}
        </div>
        <div className="tools-row" aria-labelledby="tools-title">
          <div className="tools-copy">
            <h3 id="tools-title">{localized.toolsTitle}</h3>
            <p>{localized.toolsIntroduction}</p>
          </div>
          <ul className="tool-grid">
            {capabilities.tools.map((tool) => (
              <li
                className={`tool-item${tool.footprint === "compact" ? "" : ` tool-item--${tool.footprint}`}${tool.mobileFull ? " tool-item--mobile-full" : ""}${tool.showLabel ? " tool-item--labelled" : ""}${tool.blend ? " tool-item--blend" : ""}`}
                key={tool.name}
              >
                <span className="tool-brand">
                  <Image
                    className="tool-brand__image"
                    src={tool.logo}
                    alt={tool.showLabel ? "" : `${tool.name} logo`}
                    width={tool.width}
                    height={tool.height}
                    unoptimized
                  />
                  {tool.showLabel ? <span className="tool-brand__name">{tool.name}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
