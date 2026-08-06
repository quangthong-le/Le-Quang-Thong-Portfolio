import { siteContent } from "@/src/content/site";
import { MediaLightbox } from "./MediaLightbox";

export function HowIWork() {
  const { howIWork } = siteContent;

  return (
    <section className="how-work-section" id="how-i-work" aria-labelledby="how-work-title">
      <div className="shell">
        <header className="how-work-heading">
          <h2 id="how-work-title">{howIWork.heading}</h2>
          <p>{howIWork.introduction}</p>
        </header>

        <div className="how-work-layout">
          <ol className="how-work-steps">
            {howIWork.steps.map((step, index) => (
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
