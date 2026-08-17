"use client";

import Image from "next/image";
import { siteContent } from "@/src/content/site";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function Certifications() {
  const { language } = usePortfolioPreferences();
  const { certifications } = siteContent;
  const featured = certifications.featured;
  const selectedCount = 1 + certifications.supporting.length;
  const selectedSummary = `${String(selectedCount).padStart(2, "0")} / ${String(certifications.totalCount).padStart(2, "0")}`;

  const localized =
    language === "vi"
      ? {
          heading: "Chứng chỉ nổi bật",
          introduction:
            "Một bộ chọn lọc gần đây hỗ trợ công việc của tôi trong lĩnh vực nền tảng tìm kiếm, SEO kỹ thuật và khám phá bằng AI.",
          validThrough: "Hiệu lực đến",
          selectedLabel: "Đã chọn",
          open: "Mở chứng chỉ",
        }
      : {
          heading: certifications.heading,
          introduction: certifications.introduction,
          validThrough: "Valid through",
          selectedLabel: "Selected",
          open: "Open certificate",
        };

  return (
    <section
      className="certifications-section"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="shell">
        <header className="certifications-heading">
          <h2 id="certifications-title">{localized.heading}</h2>
          <p>{localized.introduction}</p>
        </header>

        <div className="certifications-layout">
          <article className="certification-featured">
            <a
              className="certification-preview"
              href={featured.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${featured.title} certificate image`}
            >
              <Image
                src={featured.image.src}
                alt={featured.image.alt}
                width={featured.image.width}
                height={featured.image.height}
                quality={90}
                sizes="(max-width: 880px) calc(100vw - 2.5rem), 680px"
              />
            </a>
            <div className="certification-featured__meta">
              <div>
                <p>{featured.issuer}</p>
                <h3>{featured.title}</h3>
              </div>
              <p>
                {localized.validThrough} {featured.validThrough}
              </p>
            </div>
          </article>

          <div className="certification-index">
            <p className="certification-index__label">
              {localized.selectedLabel} {selectedSummary}
            </p>
            <ol>
              {certifications.supporting.map((certificate, index) => (
                <li key={certificate.title}>
                  <span className="certification-index__number" aria-hidden="true">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="certification-index__issuer">{certificate.issuer}</p>
                    <h3>{certificate.title}</h3>
                    <p className="certification-index__validity">
                      {localized.validThrough} {certificate.validThrough}
                    </p>
                    <a
                      className="text-link"
                      href={certificate.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {localized.open} ({certificate.format})
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
