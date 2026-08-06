import Image from "next/image";
import Link from "next/link";
import { featuredProjects, type PortfolioProject } from "@/src/content/projects";
import { siteContent } from "@/src/content/site";

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  const { card } = project;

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
          <p className="work-card-category">{card.category}</p>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
          <span className="text-link">{card.ctaLabel}</span>
        </div>
      </Link>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="section-intro">
          <h2 id="work-title">{siteContent.selectedWork.heading}</h2>
          <p>{siteContent.selectedWork.introduction}</p>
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
