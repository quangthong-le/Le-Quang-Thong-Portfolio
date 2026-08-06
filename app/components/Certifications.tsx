import Image from "next/image";
import { siteContent } from "@/src/content/site";

export function Certifications() {
  const { certifications } = siteContent;
  const featured = certifications.featured;
  const selectedCount = 1 + certifications.supporting.length;
  const selectedSummary = `${String(selectedCount).padStart(2, "0")} / ${String(certifications.totalCount).padStart(2, "0")}`;

  return (
    <section
      className="certifications-section"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="shell">
        <header className="certifications-heading">
          <h2 id="certifications-title">{certifications.heading}</h2>
          <p>{certifications.introduction}</p>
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
              <p>Valid through {featured.validThrough}</p>
            </div>
          </article>

          <div className="certification-index">
            <p className="certification-index__label">Selected {selectedSummary}</p>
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
                      Valid through {certificate.validThrough}
                    </p>
                    <a
                      className="text-link"
                      href={certificate.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open certificate ({certificate.format})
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
