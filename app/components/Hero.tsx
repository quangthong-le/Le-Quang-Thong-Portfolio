"use client";

import Image from "next/image";

import { siteContent } from "@/src/content/site";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function Hero() {
  const { language } = usePortfolioPreferences();
  const { hero, proof } = siteContent;

  const localizedHero =
    language === "vi"
      ? {
          eyebrow: "Lê Quang Thông · Chuyên gia SEO",
          headline: "Tôi quan tâm đến cách tìm kiếm, nội dung và website vận hành cùng nhau.",
          introduction:
            "Sự quan tâm đó kéo tôi từ nghiên cứu, lập kế hoạch, xuất bản trên WordPress, kiểm tra kỹ thuật cho đến theo dõi hiệu quả thực tế.",
          primaryAction: { label: "Xem dự án đã làm", href: "#work" },
          secondaryAction: { label: "Liên hệ", href: "#contact" },
        }
      : {
          eyebrow: hero.eyebrow,
          headline: hero.headline,
          introduction: hero.introduction,
          primaryAction: hero.primaryAction,
          secondaryAction: hero.secondaryAction,
        };

  const localizedProof =
    language === "vi"
      ? [
          { label: "Kinh nghiệm thực tế", value: "1,5+ năm" },
          { label: "Mục nội dung đã xử lý", value: "872 mục" },
          { label: "Kết quả ghi nhận", value: "278K impressions" },
        ]
      : proof.map((item) => ({ label: item.label, value: item.value }));

  return (
    <section className="shell" id="about" aria-labelledby="hero-title">
      <div className="hero">
        <div className="hero-copy">
          <p className="hero-eyebrow">{localizedHero.eyebrow}</p>
          <h1 id="hero-title">{localizedHero.headline}</h1>
          <p className="hero-introduction">{localizedHero.introduction}</p>
          <div className="hero-actions">
            <a className="button button-primary" href={localizedHero.primaryAction.href}>
              {localizedHero.primaryAction.label}
            </a>
            <a className="button button-secondary" href={localizedHero.secondaryAction.href}>
              {localizedHero.secondaryAction.label}
            </a>
          </div>
        </div>
        <figure className="hero-portrait">
          <Image
            className="hero-portrait__image"
            src={hero.portrait.src}
            alt={hero.portrait.alt}
            width={hero.portrait.width}
            height={hero.portrait.height}
            sizes="(max-width: 720px) 88vw, (max-width: 1050px) 32vw, 368px"
            quality={90}
            fetchPriority="high"
          />
        </figure>
      </div>
      <dl className="proof-list" aria-label="Selected experience evidence">
        {localizedProof.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
