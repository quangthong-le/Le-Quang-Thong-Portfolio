import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import {
  articleInsights,
  getArticleInsight,
  getNextArticleInsight,
  type InsightBlock,
} from "@/src/content/insights";
import { siteContent } from "@/src/content/site";

type InsightPageProps = {
  params: Promise<{ slug: string }>;
};

type HeadingEntry = {
  id: string;
  level: 2 | 3 | 4;
  text: string;
};

function createHeadingId(text: string, index: number) {
  const normalized = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `${normalized || "section"}-${index + 1}`;
}

function getHeadingEntries(blocks: InsightBlock[]) {
  let headingIndex = 0;

  return blocks.flatMap((block) => {
    if (block.type !== "heading") {
      return [];
    }

    const entry: HeadingEntry = {
      id: createHeadingId(block.text, headingIndex),
      level: block.level,
      text: block.text,
    };
    headingIndex += 1;
    return [entry];
  });
}

function ArticleBody({ blocks }: { blocks: InsightBlock[] }) {
  let headingIndex = 0;

  return blocks.map((block, index) => {
    if (block.type === "paragraph") {
      return <p key={index}>{block.text}</p>;
    }

    if (block.type === "list") {
      return (
        <ul key={index}>
          {block.items.map((item, itemIndex) => (
            <li key={`${index}-${itemIndex}`}>{item}</li>
          ))}
        </ul>
      );
    }

    if (block.type === "table") {
      return (
        <div className="insight-table" key={index}>
          <table>
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.note ? <p className="insight-table-note">{block.note}</p> : null}
        </div>
      );
    }

    const id = createHeadingId(block.text, headingIndex);
    headingIndex += 1;

    if (block.level === 2) {
      return <h2 id={id} key={index}>{block.text}</h2>;
    }

    if (block.level === 3) {
      return <h3 id={id} key={index}>{block.text}</h3>;
    }

    return <h4 id={id} key={index}>{block.text}</h4>;
  });
}

export function generateStaticParams() {
  return articleInsights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: InsightPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleInsight(slug);

  if (!article) {
    return { title: "Insight not found" };
  }

  const title = `${article.title} - Le Quang Thong`;

  return {
    title: { absolute: title },
    description: article.description,
    ...(siteContent.productionUrl
      ? { alternates: { canonical: `/insights/${article.slug}` } }
      : {}),
    openGraph: {
      title,
      description: article.description,
      type: "article",
    },
  };
}

export default async function InsightArticlePage({ params }: InsightPageProps) {
  const { slug } = await params;
  const article = getArticleInsight(slug);

  if (!article) {
    notFound();
  }

  const headings = getHeadingEntries(article.blocks).filter(
    (heading) => heading.level === 2,
  );
  const nextArticle = getNextArticleInsight(article.slug);

  // Only ui labels should translate; original article content remains intact.
  const localizedUi = {
    back: "← Quay lại bài viết",
    contents: "Trong bài viết này",
    all: "Tất cả bài viết",
    next: "Bài tiếp theo",
  };

  return (
    <>
      <Header />
      <main id="main-content" className="insight-article-page">
        <article>
          <header className="insight-article-hero shell">
            <Link className="insight-back" href="/insights">
              {localizedUi.back}
            </Link>
            <p className="insight-eyebrow">
              {article.category} · {article.language} · {article.readTime}
            </p>
            <h1>{article.title}</h1>
            <p className="insight-article-description">{article.description}</p>
          </header>

          <div className="insight-article-layout shell">
            <aside className="insight-toc" aria-label="Article contents">
              <p>{localizedUi.contents}</p>
              <ol>
                {headings.map((heading, index) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="insight-prose">
              <ArticleBody blocks={article.blocks} />
            </div>
          </div>
        </article>

        <nav className="insight-article-nav shell" aria-label="Article navigation">
          <Link href="/insights">{localizedUi.all}</Link>
          {nextArticle ? (
            <Link href={nextArticle.href}>
              <span>{localizedUi.next}</span>
              {nextArticle.title}
            </Link>
          ) : null}
        </nav>
      </main>
      <Footer />
    </>
  );
}
