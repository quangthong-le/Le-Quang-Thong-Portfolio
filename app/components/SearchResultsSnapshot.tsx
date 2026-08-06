import Link from "next/link";
import { getProject } from "@/src/content/projects";
import { siteContent } from "@/src/content/site";
import { MediaLightbox } from "./MediaLightbox";

export function SearchResultsSnapshot() {
  const project = getProject("multi-site-seo-growth");

  if (project?.status !== "published") {
    return null;
  }

  const evidence = project.sections.find(
    (section) => section.type === "evidence" && section.id === "search-evidence",
  );

  if (!evidence || evidence.type !== "evidence") {
    return null;
  }

  const items = evidence.items.map((item, index) => ({
    src: item.image.src,
    alt: item.image.alt,
    width: item.image.width,
    height: item.image.height,
    caption: `Site ${index + 1}`,
  }));

  return (
    <section className="search-snapshot" aria-labelledby="search-snapshot-title">
      <div className="shell">
        <div className="section-intro">
          <h2 id="search-snapshot-title">{siteContent.searchSnapshot.heading}</h2>
          <p>{siteContent.searchSnapshot.copy}</p>
        </div>
        <MediaLightbox
          items={items}
          galleryLabel="Google Search Console results across six websites"
        />
        <div className="snapshot-footer">
          <Link className="text-link" href={siteContent.searchSnapshot.action.href}>
            {siteContent.searchSnapshot.action.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
