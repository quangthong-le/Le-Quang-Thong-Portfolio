"use client";

import { siteContent } from "@/src/content/site";
import { CopyEmailButton } from "./CopyEmailButton";
import { usePortfolioPreferences } from "./usePortfolioPreferences";

export function Contact() {
  const { language } = usePortfolioPreferences();
  const { contact, person } = siteContent;

  const localized =
    language === "vi"
      ? {
          heading: "Liên hệ",
          introduction:
            "Nếu bạn cần hỗ trợ về SEO, vận hành nội dung hoặc xây dựng website trên WordPress, hãy gửi email trực tiếp cho tôi.",
          location: "Địa điểm",
          phone: "Số điện thoại",
          resume: "CV",
          resumeLink: "Tải PDF",
        }
      : {
          heading: contact.heading,
          introduction: contact.introduction,
          location: "Location",
          phone: "Phone",
          resume: "Resume",
          resumeLink: "Download PDF",
        };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="shell contact-layout">
        <div className="contact-copy">
          <h2 id="contact-title">{localized.heading}</h2>
          <p>{localized.introduction}</p>
        </div>
        <div className="contact-details">
          <div className="contact-email">
            <span className="contact-detail-label">Email</span>
            <div className="email-row">
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <CopyEmailButton email={person.email} />
            </div>
          </div>
          <dl>
            <div>
              <dt>{localized.location}</dt>
              <dd>{person.location}</dd>
            </div>
            {person.phone ? (
              <div>
                <dt>{localized.phone}</dt>
                <dd>
                  <a href={`tel:${person.phoneHref}`}>{person.phone}</a>
                </dd>
              </div>
            ) : null}
            {person.resumeUrl ? (
              <div>
                <dt>{localized.resume}</dt>
                <dd>
                  <a href={person.resumeUrl} download>
                    {localized.resumeLink}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>
          {person.socialLinks.length ? (
            <nav className="contact-socials" aria-label="Social profiles">
              {person.socialLinks.map((social) => (
                <a href={social.url} key={social.url} rel="noreferrer" target="_blank">
                  {social.label}
                </a>
              ))}
            </nav>
          ) : null}
        </div>
      </div>
    </section>
  );
}
