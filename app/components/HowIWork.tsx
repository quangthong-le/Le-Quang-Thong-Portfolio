"use client";

import { siteContent } from "@/src/content/site";
import { MediaLightbox } from "./MediaLightbox";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function HowIWork() {
  const { language } = usePortfolioPreferences();
  const { howIWork } = siteContent;

  const localized =
    language === "vi"
      ? {
          heading: "Quy trình làm việc",
          introduction:
            "Một quy trình thực tế tôi điều chỉnh tùy theo từng website, nội dung và ưu tiên của dự án.",
          steps: [
            {
              title: "Hiểu rõ website",
              description:
                "Đánh giá website, môi trường tìm kiếm, đối thủ cạnh tranh và dữ liệu hiệu suất hiện có.",
            },
            {
              title: "Xác định ưu tiên",
              description:
                "Nhóm từ khóa theo ý định, lập bản đồ nội dung và quyết định nội dung nào cần tạo, cải thiện, hợp nhất hoặc loại bỏ.",
            },
            {
              title: "Triển khai cẩn thận",
              description:
                "Chuẩn bị nội dung, cập nhật WordPress và kiểm tra các yếu tố trên trang, chuyển hướng, lập chỉ mục và các vấn đề kỹ thuật.",
            },
            {
              title: "Theo dõi và tinh chỉnh",
              description:
                "Giám sát crawl, lập chỉ mục và hiệu suất tìm kiếm, sau đó điều chỉnh kế hoạch khi website phát triển.",
            },
          ],
        }
      : {
          heading: howIWork.heading,
          introduction: howIWork.introduction,
          steps: howIWork.steps,
        };

  return (
    <section className="how-work-section" id="how-i-work" aria-labelledby="how-work-title">
      <div className="shell">
        <header className="how-work-heading">
          <h2 id="how-work-title">{localized.heading}</h2>
          <p>{localized.introduction}</p>
        </header>

        <div className="how-work-layout">
          <ol className="how-work-steps">
            {localized.steps.map((step, index) => (
              <li key={step.title}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="how-work-media">
            <MediaLightbox
              items={howIWork.images}
              galleryLabel="Examples of SEO research and implementation planning"
              previewSizes="(max-width: 880px) calc(100vw - 2.5rem), (max-width: 1440px) 52vw, 680px"
              previewObjectFit="contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
