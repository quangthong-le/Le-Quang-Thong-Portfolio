import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { ProjectHero } from "@/app/components/ProjectHero";
import { ProjectSection } from "@/app/components/ProjectSection";
import { getProject, publishedProjects } from "@/src/content/projects";
import { siteContent } from "@/src/content/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishedProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.status !== "published") {
    return { title: "Project not found" };
  }

  return {
    title: { absolute: project.metadata.title },
    description: project.metadata.description,
    ...(siteContent.productionUrl
      ? { alternates: { canonical: `/work/${project.slug}` } }
      : {}),
    openGraph: {
      title: project.metadata.title,
      description: project.metadata.description,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.status !== "published") {
    notFound();
  }

  return (
    <>
      <Header />
      <main id="main-content" className="case-study-page">
        <ProjectHero hero={project.hero} />
        <div className="case-study-body shell">
          {project.sections.map((section) => (
            <ProjectSection section={section} key={section.id} />
          ))}
          <nav className="next-project" aria-label="Project navigation">
            <Link href={project.nextProject.href}>{project.nextProject.label}</Link>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  );
}
