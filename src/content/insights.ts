import generatedArticles from "./insights.generated.json";

export type InsightBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | { type: "list"; items: string[] }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
      note?: string;
    };

type InsightBase = {
  slug: string;
  title: string;
  language: "English" | "Vietnamese";
  category: string;
  description: string;
  readTime: string;
  featured: boolean;
  order: number;
};

export type ArticleInsight = InsightBase & {
  kind: "article";
  href: string;
  blocks: InsightBlock[];
};

export type ExternalInsight = InsightBase & {
  kind: "external";
  href: string;
};

export type PortfolioInsight = ArticleInsight | ExternalInsight;

const articles = (generatedArticles as unknown as Array<InsightBase & {
  blocks: InsightBlock[];
}>).map(
  (article): ArticleInsight => ({
    ...article,
    kind: "article",
    href: `/insights/${article.slug}`,
  }),
);

const productContent: ExternalInsight[] = [
  {
    slug: "hat-ca-phe-arabica-son-la",
    title: "Hạt Cà Phê Arabica Sơn La",
    language: "Vietnamese",
    category: "Product content",
    description:
      "A live product page combining origin, processing, flavour notes, comparisons, purchase considerations, and FAQs.",
    readTime: "Live page",
    featured: true,
    order: 17,
    kind: "external",
    href: "https://procaphe.com/san-pham/hat-ca-phe-arabica-son-la",
  },
  {
    slug: "hat-ca-phe-robusta-bmt",
    title: "Hạt Cà Phê Robusta BMT",
    language: "Vietnamese",
    category: "Product content",
    description:
      "A live commercial content sample built around product characteristics, flavour, preparation, and buyer questions.",
    readTime: "Live page",
    featured: false,
    order: 18,
    kind: "external",
    href: "https://procaphe.com/san-pham/hat-ca-phe-robusta-bmt",
  },
];

export const articleInsights = [...articles].sort((a, b) => a.order - b.order);

export const englishArticleInsights = articleInsights.filter(
  (article) => article.language === "English",
);

export const vietnameseArticleInsights = articleInsights.filter(
  (article) => article.language === "Vietnamese",
);

export const productInsights = [...productContent].sort(
  (a, b) => a.order - b.order,
);

export const englishInsights: PortfolioInsight[] = [...englishArticleInsights];

export const vietnameseInsights: PortfolioInsight[] = [
  ...vietnameseArticleInsights,
  ...productInsights,
].sort((a, b) => a.order - b.order);

export const allInsights: PortfolioInsight[] = [
  ...articleInsights,
  ...productInsights,
].sort((a, b) => a.order - b.order);

const featuredSlugs = [
  "what-is-ai",
  "specialty-coffee-la-gi",
  "hat-ca-phe-arabica-son-la",
];

export const featuredInsights = featuredSlugs
  .map((slug) => allInsights.find((insight) => insight.slug === slug))
  .filter((insight): insight is PortfolioInsight => Boolean(insight));

export function getArticleInsight(slug: string) {
  return articleInsights.find((article) => article.slug === slug);
}

export function getNextArticleInsight(slug: string) {
  const currentIndex = articleInsights.findIndex((article) => article.slug === slug);

  if (currentIndex < 0) {
    return undefined;
  }

  return articleInsights[(currentIndex + 1) % articleInsights.length];
}
