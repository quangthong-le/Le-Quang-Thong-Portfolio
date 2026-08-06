import Link from "next/link";
import type { ProjectHero as ProjectHeroContent } from "@/src/content/projects";

export function ProjectHero({ hero }: { hero: ProjectHeroContent }) {
  return (
    <header className="case-study-hero shell">
      <Link className="case-study-back" href="/#work">
        Back to selected work
      </Link>
      <p className="case-study-eyebrow">{hero.eyebrow}</p>
      <h1>{hero.title}</h1>
      <p className="case-study-lead">{hero.lead}</p>
      <dl className="project-facts">
        {hero.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
