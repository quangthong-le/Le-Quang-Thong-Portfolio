type SocialLink = {
  label: string;
  url: string;
};

export type NavigationItem = {
  label: string;
  href: string;
};

type ProofItem = {
  value: string;
  label: string;
};

type CapabilityGroup = {
  title: string;
  description: string;
};

type ToolFootprint = "compact" | "standard" | "wide";

type ToolItem = {
  name: string;
  logo: string;
  width: number;
  height: number;
  footprint: ToolFootprint;
  showLabel?: boolean;
  mobileFull?: boolean;
  blend?: boolean;
};

type CertificationItem = {
  title: string;
  issuer: string;
  validThrough: string;
  href: string;
  format: "Image" | "PDF";
};

type WorkStep = {
  title: string;
  description: string;
};

const configuredProductionUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");

export const siteContent = {
  metadata: {
    title: "Le Quang Thong - SEO Specialist",
    description:
      "SEO Specialist working across search strategy, content audits, information architecture, UX/UI, WordPress implementation, technical QA, and organic-search monitoring.",
  },
  person: {
    name: "Le Quang Thong",
    role: "SEO Specialist",
    location: "Ho Chi Minh City, Vietnam",
    email: "thong17102003@gmail.com",
    phone: "+84 314 8618" as string | undefined,
    phoneHref: "+843148618",
    resumeUrl: "/cv.pdf" as string | undefined,
    socialLinks: [] as SocialLink[],
  },
  productionUrl: configuredProductionUrl || undefined,
  navigation: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Insights", href: "/insights" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavigationItem[],
  hero: {
    eyebrow: "Le Quang Thong · SEO Specialist",
    headline: "I’m curious about how search, content, and websites work together.",
    introduction:
      "That curiosity keeps me involved from research and planning through WordPress publishing, technical checks, and performance monitoring.",
    portrait: {
      src: "/images/about/le-quang-thong.jpg",
      alt: "Le Quang Thong",
      width: 1920,
      height: 2560,
    },
    primaryAction: { label: "View selected work", href: "#work" },
    secondaryAction: { label: "Contact me", href: "#contact" },
  },
  proof: [
    {
      value: "1.5+ years",
      label: "Hands-on SEO and website delivery",
    },
    {
      value: "872",
      label: "Legacy content items removed, merged, or updated",
    },
    {
      value: "278K impressions",
      label: "Recorded in a three-month GSC snapshot",
    },
  ] satisfies ProofItem[],
  howIWork: {
    heading: "How I work",
    introduction:
      "A practical process I adapt to the website, its content, and the priorities at hand.",
    steps: [
      {
        title: "Understand the site",
        description:
          "Review the website, search landscape, competitors, and available performance data.",
      },
      {
        title: "Set priorities",
        description:
          "Group keywords by intent, map content, and decide what should be created, improved, merged, or removed.",
      },
      {
        title: "Implement carefully",
        description:
          "Prepare content, update WordPress, and check on-page elements, redirects, indexing, and technical details.",
      },
      {
        title: "Monitor and refine",
        description:
          "Track crawl, indexing, and search performance, then adjust the plan as the site develops.",
      },
    ] satisfies WorkStep[],
    images: [
      {
        src: "/images/how-i-work/keyword-research.webp",
        alt: "Keyword research sheet grouping coffee keywords by intent, type, and priority",
        width: 1896,
        height: 974,
        previewAspectRatio: "1896 / 974",
        caption: "Keyword research and grouping for Pro Cà Phê",
      },
      {
        src: "/images/how-i-work/implementation-checklist.webp",
        alt: "SEO implementation checklist covering preparation, site structure, redirects, technical work, and monitoring",
        width: 1460,
        height: 1034,
        previewAspectRatio: "1460 / 1034",
        caption: "Implementation checklist for the Pro Cà Phê rebuild",
      },
    ],
  },
  selectedWork: {
    heading: "Selected work",
    introduction:
      "These projects show how I handle content audits, multi-site SEO, and WordPress launches from planning through delivery.",
  },
  searchSnapshot: {
    heading: "Google Search Console evidence",
    copy:
      "Three-month snapshots from six niche websites. Results are shown by property without aggregation.",
    action: {
      label: "View the multi-site case study",
      href: "/work/multi-site-seo-growth",
    },
  },
  capabilities: {
    heading: "Capabilities",
    introduction:
      "Four areas I use together to move from search research to a working, measurable website.",
    groups: [
      {
        title: "SEO research and planning",
        description:
          "Keyword and competitor research, SERP and search-intent analysis, keyword mapping, and content planning.",
      },
      {
        title: "Content operations",
        description:
          "Content audits, SEO writing and editing, refreshes, internal linking, and WordPress publishing.",
      },
      {
        title: "Site structure and journeys",
        description:
          "Information architecture, navigation, page hierarchy, content-led wireframes, and paths to action.",
      },
      {
        title: "Technical SEO and delivery",
        description:
          "Crawl and indexation checks, redirects, sitemaps, metadata QA, responsive launch checks, and GSC monitoring.",
      },
    ] satisfies CapabilityGroup[],
    toolsIntroduction:
      "A practical toolkit spanning research, audits, publishing, measurement, migration, and launch work.",
    tools: [
      {
        name: "WordPress",
        logo: "/images/tools/wordpress-wordmark.png",
        width: 2000,
        height: 680,
        footprint: "compact",
      },
      {
        name: "Google Search Console",
        logo: "/images/tools/google-search-console-wordmark.svg",
        width: 278,
        height: 40,
        footprint: "compact",
      },
      {
        name: "Google Analytics 4",
        logo: "/images/tools/google-analytics-wordmark.png",
        width: 1519,
        height: 402,
        footprint: "compact",
      },
      {
        name: "Semrush",
        logo: "/images/tools/semrush-wordmark.svg",
        width: 361,
        height: 51,
        footprint: "compact",
      },
      {
        name: "Ahrefs",
        logo: "/images/tools/ahrefs-wordmark.svg",
        width: 885,
        height: 248,
        footprint: "compact",
      },
      {
        name: "Cloudflare",
        logo: "/images/tools/cloudflare-wordmark.svg",
        width: 109,
        height: 41,
        footprint: "compact",
      },
      {
        name: "Screaming Frog",
        logo: "/images/tools/screaming-frog.png",
        width: 250,
        height: 60,
        footprint: "wide",
        mobileFull: true,
        blend: true,
      },
      {
        name: "Google Workspace",
        logo: "/images/tools/google-workspace.png",
        width: 640,
        height: 82,
        footprint: "standard",
        mobileFull: true,
      },
      {
        name: "Keywordtool.io",
        logo: "/images/tools/keyword-tool.svg",
        width: 2150,
        height: 287,
        footprint: "standard",
      },
      {
        name: "SpySERP",
        logo: "/images/tools/spyserp.png",
        width: 150,
        height: 55,
        footprint: "standard",
      },
      {
        name: "SEOquake",
        logo: "/images/tools/seoquake.png",
        width: 125,
        height: 91,
        footprint: "compact",
      },
      {
        name: "WooCommerce",
        logo: "/images/tools/woocommerce.svg",
        width: 95,
        height: 26,
        footprint: "compact",
      },
      {
        name: "All-in-One WP Migration",
        logo: "/images/tools/all-in-one-wp-migration.png",
        width: 256,
        height: 256,
        footprint: "wide",
        showLabel: true,
        mobileFull: true,
      },
    ] satisfies ToolItem[],
  },
  certifications: {
    totalCount: 6,
    heading: "Selected certifications",
    introduction:
      "A focused selection of recent coursework supporting my work across search fundamentals, technical SEO, and AI-assisted discovery.",
    featured: {
      title: "AEO Fundamentals",
      issuer: "HubSpot Academy",
      validThrough: "10 Aug 2028",
      href: "/certificates/hubspot-aeo-fundamentals.webp",
      image: {
        src: "/certificates/hubspot-aeo-fundamentals.webp",
        width: 1140,
        height: 880,
        alt: "HubSpot Academy AEO Fundamentals certificate awarded to Quang Thong Le",
      },
    },
    supporting: [
      {
        title: "Technical SEO and AI Search Essentials with Semrush",
        issuer: "Semrush Academy",
        validThrough: "12 Jul 2027",
        href: "/certificates/semrush-technical-seo-ai-search.pdf",
        format: "PDF",
      },
      {
        title: "SEO Essentials with Semrush",
        issuer: "Semrush Academy",
        validThrough: "12 Jul 2027",
        href: "/certificates/semrush-seo-essentials.pdf",
        format: "PDF",
      },
    ] satisfies CertificationItem[],
  },
  contact: {
    heading: "Contact",
    introduction:
      "For SEO roles, content operations, or WordPress website work, email me directly.",
  },
  education: {
    institution: "Ho Chi Minh University of Industry and Trade",
    period: "2021 - 2025",
    degree: "B.A. in English Linguistics",
    concentration: "Commercial English",
  },
  languages: [
    { language: "Vietnamese", level: "Native" },
    { language: "English", level: "Working Proficiency" },
    { language: "Chinese", level: "Basic" },
  ],
} as const;
