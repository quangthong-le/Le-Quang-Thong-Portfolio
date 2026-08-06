import type { ProjectSection as ProjectSectionContent } from "@/src/content/projects";
import { MediaLightbox } from "./MediaLightbox";

function SectionHeading({ id, children }: { id: string; children: string }) {
  return <h2 id={`${id}-title`}>{children}</h2>;
}

function assertNever(section: never): never {
  throw new Error(`Unsupported project section type: ${JSON.stringify(section)}`);
}

export function ProjectSection({ section }: { section: ProjectSectionContent }) {
  const labelledBy = `${section.id}-title`;

  if (section.type === "text") {
    return (
      <section className="project-section project-section-text" id={section.id} aria-labelledby={labelledBy}>
        <SectionHeading id={section.id}>{section.heading}</SectionHeading>
        <p>{section.body}</p>
      </section>
    );
  }

  if (section.type === "list") {
    return (
      <section className="project-section project-section-list" id={section.id} aria-labelledby={labelledBy}>
        <div>
          <SectionHeading id={section.id}>{section.heading}</SectionHeading>
          {section.introduction ? <p>{section.introduction}</p> : null}
        </div>
        <ul>
          {section.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    );
  }

  if (section.type === "decision") {
    return (
      <section className="project-section" id={section.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={section.id}>{section.heading}</SectionHeading>
          <p>{section.introduction}</p>
        </div>
        <dl className="decision-grid">
          {section.items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  if (section.type === "workflow") {
    return (
      <section className="project-section" id={section.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={section.id}>{section.heading}</SectionHeading>
          {section.introduction ? <p>{section.introduction}</p> : null}
        </div>
        <div className="workflow-grid">
          {section.steps.map((step) => (
            <article key={step.title}>
              <span className="workflow-number" aria-hidden="true">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (section.type === "comparison") {
    const items = section.images.map((image) => ({
      src: image.src,
      alt: image.alt,
      width: image.width,
      height: image.height,
      caption: image.label,
    }));

    return (
      <section className="project-section project-section-comparison" id={section.id} aria-labelledby={labelledBy}>
        <SectionHeading id={section.id}>{section.heading}</SectionHeading>
        <MediaLightbox
          items={items}
          galleryLabel={`${section.heading} image comparison`}
          previewSizes="(max-width: 520px) calc(100vw - 2.5rem), (max-width: 880px) 50vw, 560px"
        />
      </section>
    );
  }

  if (section.type === "evidence") {
    const images = section.items.map((item, index) => ({
      src: item.image.src,
      alt: item.image.alt,
      width: item.image.width,
      height: item.image.height,
      caption: `Site ${index + 1}`,
    }));

    return (
      <section className="project-section project-section-evidence" id={section.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={section.id}>{section.heading}</SectionHeading>
          <p>{section.introduction}</p>
        </div>
        <MediaLightbox items={images} galleryLabel="Google Search Console evidence" />
      </section>
    );
  }

  if (section.type === "media") {
    return (
      <section className="project-section project-section-media" id={section.id} aria-labelledby={labelledBy}>
        <div className="project-section-intro">
          <SectionHeading id={section.id}>{section.heading}</SectionHeading>
          {section.introduction ? <p>{section.introduction}</p> : null}
        </div>
        <div
          className={`project-media${section.image.presentation === "browser" ? " project-media-browser" : ""}`}
        >
          <MediaLightbox
            items={[section.image]}
            galleryLabel={section.heading}
            previewSizes="(max-width: 767px) calc(100vw - 2.5rem), 1136px"
            previewAspectRatio={
              section.image.presentation === "evidence"
                ? `${section.image.width} / ${section.image.height}`
                : undefined
            }
            previewObjectFit={section.image.presentation === "evidence" ? "contain" : "cover"}
          />
        </div>
      </section>
    );
  }

  if (section.type === "outcome") {
    return (
      <section className="project-section project-section-outcome" id={section.id} aria-labelledby={labelledBy}>
        <SectionHeading id={section.id}>{section.heading}</SectionHeading>
        <div>
          <p>{section.body}</p>
          {section.note ? <aside>{section.note}</aside> : null}
        </div>
      </section>
    );
  }

  return assertNever(section);
}
