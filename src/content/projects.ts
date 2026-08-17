type ProjectStatus = "draft" | "published";

type ProjectMetadata = {
  title: string;
  description: string;
};

type ProjectFact = {
  label: string;
  value: string;
};

type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
  caption?: string;
  presentation?: "browser" | "document" | "evidence";
};

type ProjectCard = {
  category: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: ProjectImage;
};

export type ProjectHero = {
  eyebrow: string;
  title: string;
  lead: string;
  facts: ProjectFact[];
};

type SearchEvidence = {
  label: string;
  period: string;
  clicks: string;
  impressions: string;
  ctr: string;
  averagePosition: string;
  image: ProjectImage;
};

type TextSection = {
  type: "text";
  id: string;
  heading: string;
  body: string;
};

type ListSection = {
  type: "list";
  id: string;
  heading: string;
  introduction?: string;
  items: string[];
};

type DecisionSection = {
  type: "decision";
  id: string;
  heading: string;
  introduction: string;
  items: Array<{
    label: string;
    description: string;
  }>;
};

type WorkflowSection = {
  type: "workflow";
  id: string;
  heading: string;
  introduction?: string;
  steps: Array<{
    number: string;
    title: string;
    description: string;
  }>;
};

type ComparisonSection = {
  type: "comparison";
  id: string;
  heading: string;
  images: [ProjectImage, ProjectImage];
};

type EvidenceSection = {
  type: "evidence";
  id: string;
  heading: string;
  introduction: string;
  caption: string;
  items: SearchEvidence[];
};

type MediaSection = {
  type: "media";
  id: string;
  heading: string;
  introduction?: string;
  image: ProjectImage;
};

type OutcomeSection = {
  type: "outcome";
  id: string;
  heading: string;
  body: string;
  note?: string;
};

export type ProjectSection =
  | TextSection
  | ListSection
  | DecisionSection
  | WorkflowSection
  | ComparisonSection
  | EvidenceSection
  | MediaSection
  | OutcomeSection;

export type PortfolioProject = {
  slug: string;
  status: ProjectStatus;
  featured: boolean;
  order: number;
  card: ProjectCard;
  metadata: ProjectMetadata;
  hero: ProjectHero;
  sections: ProjectSection[];
  nextProject: {
    label: string;
    href: string;
  };
};

const projects: PortfolioProject[] = [
  {
    slug: "pro-caphe",
    status: "published",
    featured: true,
    order: 1,
    card: {
      category: "SEO strategy, content audit, and UX/UI",
      title: "Rebuilding Pro Cà Phê from content discovery to enquiry",
      description:
        "Pro Cà Phê needed more than a visual refresh. I audited 872 legacy items, rebuilt the site structure, and led the UX/UI redesign through launch.",
      ctaLabel: "View project",
      image: {
        src: "/images/projects/pro-caphe-after.webp",
        width: 2880,
        height: 13888,
        alt: "Pro Cà Phê homepage after the content and UX/UI redesign",
        presentation: "document",
      },
    },
    metadata: {
      title: "Pro Cà Phê SEO, Content Audit & UX/UI Redesign - Le Quang Thong",
      description:
        "A case study covering the audit of 872 legacy content items, information architecture, SEO strategy, UX/UI redesign, implementation collaboration, and the relaunch of Pro Cà Phê.",
    },
    hero: {
      eyebrow: "Featured case study · Pro Cà Phê",
      title: "Turning organic visibility into a clearer path to products and business enquiries",
      lead:
        "Pro Cà Phê had accumulated organic traffic and a large content library, but the website no longer reflected the brand's intended positioning. I led the content audit, information architecture, and UX/UI redesign, then worked with IT to bring the new experience live.",
      facts: [
        {
          label: "Role",
          value: "SEO Strategy, Information Architecture & UX/UI Lead",
        },
        {
          label: "Scope",
          value: "Content audit, on-page and technical SEO, UX/UI, implementation QA",
        },
        {
          label: "Content actions",
          value: "872 items removed, merged, or updated",
        },
        {
          label: "Status",
          value: "Live; post-launch measurement in progress",
        },
      ],
    },
    sections: [
      {
        type: "decision",
        id: "audit-and-diagnosis",
        heading: "Building the evidence before redesigning the website",
        introduction:
          "I created a complete content and URL inventory, then reviewed search intent, keyword mapping, cannibalisation, internal links, redirects, metadata, indexation, technical issues, and each page's role in the target journey.",
        items: [
          {
            label: "Keep",
            description:
              "Relevant, useful content that already supported the target topic and user need",
          },
          {
            label: "Update",
            description:
              "Pages with potential but weak intent alignment, structure, depth, metadata, or conversion pathways",
          },
          {
            label: "Merge",
            description:
              "Overlapping pages that diluted topical clarity or competed for similar queries",
          },
          {
            label: "Remove",
            description:
              "Outdated, unnecessary, off-topic, or low-value pages that did not support the brand direction",
          },
          {
            label: "Redirect",
            description:
              "Old URLs that needed a relevant destination after consolidation or removal",
          },
        ],
      },
      {
        type: "media",
        id: "site-structure",
        heading: "Restructuring the site around topics and user needs",
        introduction:
          "I translated the audit into a new site map connecting coffee knowledge, product categories, equipment, services, and company pages. Each topic received a clearer place within the wider website.",
        image: {
          src: "/images/projects/pro-caphe-site-structure.webp",
          width: 1196,
          height: 1054,
          alt: "Mind map showing the restructured Pro Cà Phê website across coffee knowledge, products, equipment, services, news, and company pages",
          caption:
            "The proposed site structure connects informational topics with coffee products, equipment, services, and supporting company pages.",
          presentation: "evidence",
        },
      },
      {
        type: "media",
        id: "content-plan",
        heading: "Turning the new structure into a content plan",
        introduction:
          "I mapped core and supporting topics by root, seed, node, page type, search intent, target keyword, and URL. This created a practical plan for category, product, service, pillar, and cluster pages.",
        image: {
          src: "/images/projects/pro-caphe-content-plan.webp",
          width: 1795,
          height: 877,
          alt: "Pro Cà Phê content plan showing site sections, topic clusters, page types, titles, URLs, keywords, search volume, difficulty, intent, and status",
          caption:
            "An excerpt from the working content plan, covering page type, title, URL, keywords, search metrics, intent, and implementation status.",
          presentation: "evidence",
        },
      },
      {
        type: "text",
        id: "ux-ui-and-implementation",
        heading: "Designing the experience and carrying it through to launch",
        body:
          "I designed the revised hierarchy, content modules, navigation, calls to action, visual rhythm, and responsive requirements. I then worked with IT through implementation and completed internal-link, metadata, redirect, indexation, responsive, and launch QA.",
      },
      {
        type: "comparison",
        id: "before-and-after",
        heading: "Before and after",
        images: [
          {
            src: "/images/projects/pro-caphe-before.webp",
            width: 402,
            height: 2048,
            alt: "Pro Cà Phê homepage before the content and UX/UI redesign",
            label: "Before",
            caption:
              "The previous homepage was heavily product-led and did not provide a strong editorial bridge between informational search traffic and the wider brand ecosystem.",
            presentation: "document",
          },
          {
            src: "/images/projects/pro-caphe-after.webp",
            width: 2880,
            height: 13888,
            alt: "Pro Cà Phê homepage after the content and UX/UI redesign",
            label: "After",
            caption:
              "The new homepage uses a clearer editorial hierarchy, introduces coffee knowledge and origin stories, and creates contextual paths toward products and business enquiries.",
            presentation: "document",
          },
        ],
      },
      {
        type: "outcome",
        id: "outcome",
        heading: "Implementation outcome",
        body:
          "The new experience is live. A total of 872 legacy content items received remove, merge, or update actions, and the website now expresses a more coherent coffee ecosystem with clearer routes from information discovery to product and contact pages.",
        note:
          "Because the redesign was published recently, I am treating performance as a post-launch monitoring phase rather than claiming an SEO or conversion uplift before sufficient data exists.",
      },
    ],
    nextProject: {
      label: "Next project: Multi-site SEO growth",
      href: "/work/multi-site-seo-growth",
    },
  },
  {
    slug: "multi-site-seo-growth",
    status: "published",
    featured: true,
    order: 2,
    card: {
      category: "Multi-site SEO and WordPress",
      title: "Managing SEO across six niche websites",
      description:
        "I handled research, content planning, WordPress publishing, technical checks, indexing, and Search Console monitoring across six sites.",
      ctaLabel: "View project",
      image: {
        src: "/images/projects/gsc-site-03.webp",
        width: 1271,
        height: 402,
        alt: "Google Search Console performance snapshot for one of six niche websites",
        presentation: "evidence",
      },
    },
    metadata: {
      title: "Multi-site SEO Growth Across Six Niche Websites - Le Quang Thong",
      description:
        "A project covering niche research, reusable WordPress foundations, differentiated content and visuals, AI-assisted publishing, technical SEO, internal linking, indexation, and Google Search Console monitoring across six websites.",
    },
    hero: {
      eyebrow: "Multi-site SEO · Six websites",
      title: "Managing SEO across six websites, each with its own direction",
      lead:
        "I created and managed a shared WordPress foundation for six niche websites, then adapted the content, imagery, structure, and topical focus for each one. My work covered research, WordPress setup, content production, on-page and technical SEO, internal linking, indexing, and Google Search Console monitoring.",
      facts: [
        { label: "Role", value: "End-to-end SEO and website operations" },
        { label: "Scope", value: "Six niche websites" },
        { label: "Platform", value: "WordPress" },
        { label: "Evidence", value: "Three-month Google Search Console snapshots" },
      ],
    },
    sections: [
      {
        type: "text",
        id: "challenge",
        heading: "Working efficiently without copying the experience",
        body:
          "A shared technical foundation made launches more efficient, but each website still needed its own topical focus, content, imagery, and presentation. The challenge was to keep the working process consistent while giving every site its own content and user experience.",
      },
      {
        type: "workflow",
        id: "workflow",
        heading: "How I managed the work",
        steps: [
          {
            number: "01",
            title: "Research",
            description:
              "Evaluate the niche, search demand, topic opportunities, and domain context.",
          },
          {
            number: "02",
            title: "Structure",
            description:
              "Create the site architecture, topic clusters, keyword map, categories, and publishing plan.",
          },
          {
            number: "03",
            title: "Build",
            description: "Set up WordPress and the reusable technical foundation.",
          },
          {
            number: "04",
            title: "Differentiate",
            description:
              "Rewrite the necessary copy, replace imagery, adapt layout details, and align each website with its own topic and audience.",
          },
          {
            number: "05",
            title: "Publish and optimise",
            description:
              "Write the homepage manually, use AI-assisted drafts for supporting content, structure headings, add metadata and internal links, and complete publishing checks.",
          },
          {
            number: "06",
            title: "Monitor",
            description:
              "Submit and validate indexing, review Google Search Console data, track queries and pages, and respond to visibility changes.",
          },
        ],
      },
      {
        type: "evidence",
        id: "search-evidence",
        heading: "Google Search Console snapshots",
        introduction:
          "Six three-month snapshots are shown individually so the differences in visibility and volatility between properties remain clear.",
        caption:
          "Three-month Google Search Console snapshots supplied for the project. Property names remain visible with the owner's approval.",
        items: [
          {
            label: "Site 01",
            period: "Three months",
            clicks: "915",
            impressions: "20.1K",
            ctr: "4.6%",
            averagePosition: "8.5",
            image: {
              src: "/images/projects/gsc-site-01.webp",
              width: 2833,
              height: 1046,
              alt: "Google Search Console snapshot for niche website 01 showing 915 clicks, 20.1K impressions, 4.6% CTR, and average position 8.5",
              label: "Site 01",
              presentation: "evidence",
            },
          },
          {
            label: "Site 02",
            period: "Three months",
            clicks: "153",
            impressions: "5.27K",
            ctr: "2.9%",
            averagePosition: "8.3",
            image: {
              src: "/images/projects/gsc-site-02.webp",
              width: 1271,
              height: 458,
              alt: "Google Search Console snapshot for niche website 02 showing 153 clicks, 5.27K impressions, 2.9% CTR, and average position 8.3",
              label: "Site 02",
              presentation: "evidence",
            },
          },
          {
            label: "Site 03",
            period: "Three months",
            clicks: "22.2K",
            impressions: "278K",
            ctr: "8%",
            averagePosition: "7.1",
            image: {
              src: "/images/projects/gsc-site-03.webp",
              width: 1271,
              height: 402,
              alt: "Google Search Console snapshot for niche website 03 showing 22.2K clicks, 278K impressions, 8% CTR, and average position 7.1",
              label: "Site 03",
              presentation: "evidence",
            },
          },
          {
            label: "Site 04",
            period: "Three months",
            clicks: "207",
            impressions: "2.43K",
            ctr: "8.5%",
            averagePosition: "14.8",
            image: {
              src: "/images/projects/gsc-site-04.webp",
              width: 1280,
              height: 462,
              alt: "Google Search Console snapshot for niche website 04 showing 207 clicks, 2.43K impressions, 8.5% CTR, and average position 14.8",
              label: "Site 04",
              presentation: "evidence",
            },
          },
          {
            label: "Site 05",
            period: "Three months",
            clicks: "333",
            impressions: "8.95K",
            ctr: "3.7%",
            averagePosition: "8.7",
            image: {
              src: "/images/projects/gsc-site-05.webp",
              width: 1280,
              height: 532,
              alt: "Google Search Console snapshot for niche website 05 showing 333 clicks, 8.95K impressions, 3.7% CTR, and average position 8.7",
              label: "Site 05",
              presentation: "evidence",
            },
          },
          {
            label: "Site 06",
            period: "Three months",
            clicks: "151",
            impressions: "6.61K",
            ctr: "2.3%",
            averagePosition: "16.7",
            image: {
              src: "/images/projects/gsc-site-06.webp",
              width: 1280,
              height: 537,
              alt: "Google Search Console snapshot for niche website 06 showing 151 clicks, 6.61K impressions, 2.3% CTR, and average position 16.7",
              label: "Site 06",
              presentation: "evidence",
            },
          },
          {
            label: "Site 07",
            period: "Three months",
            clicks: "151",
            impressions: "6.61K",
            ctr: "2.3%",
            averagePosition: "16.7",
            image: {
              src: "/images/projects/gsc-site-07.webp",
              width: 1280,
              height: 525,
              alt: "Google Search Console snapshot for niche website 07 showing 151 clicks, 6.61K impressions, 2.3% CTR, and average position 16.7",
              label: "Site 07",
              presentation: "evidence",
            },
          },
        ],
      },
    ],
    nextProject: {
      label: "Next project: WordPress e-commerce deployment",
      href: "/work/wordpress-ecommerce-deployment",
    },
  },
  {
    slug: "wordpress-ecommerce-deployment",
    status: "published",
    featured: true,
    order: 3,
    card: {
      category: "WordPress e-commerce launch",
      title: "Preparing a WordPress store for launch",
      description:
        "I adapted the site content and imagery, checked WooCommerce and SEO setup, and completed responsive and launch QA.",
      ctaLabel: "View project",
      image: {
        src: "/images/projects/facingforward-homepage.webp",
        width: 890,
        height: 2048,
        alt: "WordPress e-commerce homepage after migration and adaptation",
        presentation: "browser",
      },
    },
    metadata: {
      title: "WordPress E-commerce Migration, Adaptation & SEO Setup - Le Quang Thong",
      description:
        "A case study covering WordPress migration with All-in-One WP Migration, content and image adaptation, WooCommerce checks, SEO setup, responsive QA, domain launch, and Google Search Console configuration.",
    },
    hero: {
      eyebrow: "WordPress, e-commerce and SEO setup",
      title: "Launching a differentiated e-commerce website from a reusable foundation",
      lead:
        "I used a reusable WordPress foundation to accelerate the build, then changed the required content and imagery, adapted the presentation, configured and checked the e-commerce experience, completed the SEO setup, and launched the new website.",
      facts: [
        { label: "Role", value: "WordPress setup and SEO implementation" },
        { label: "Platform", value: "WordPress and WooCommerce" },
        { label: "Migration", value: "All-in-One WP Migration" },
        {
          label: "Scope",
          value: "Migration, differentiation, store checks, SEO, and launch",
        },
      ],
    },
    sections: [
      {
        type: "text",
        id: "challenge",
        heading: "Launch efficiently without publishing a copied experience",
        body:
          "The starting point was an existing WordPress foundation. The task was not simply to copy it to a new domain, but to adapt the site so the new property had different content, imagery, visual details, and search relevance while retaining an efficient technical setup.",
      },
      {
        type: "list",
        id: "work-completed",
        heading: "Work completed",
        items: [
          "WordPress migration, installation, and configuration",
          "Content, image, layout, and navigation adaptation",
          "WooCommerce product, cart, and checkout checks",
          "On-page SEO, internal linking, sitemap, and indexation setup",
          "Responsive, launch, Google Search Console, and post-launch QA",
        ],
      },
      {
        type: "media",
        id: "website-preview",
        heading: "The launched e-commerce website",
        image: {
          src: "/images/projects/facingforward-homepage.webp",
          width: 890,
          height: 2048,
          alt: "WordPress e-commerce homepage after migration and adaptation",
          caption:
            "The homepage after migration, content and image adaptation, store configuration, and launch checks.",
          presentation: "browser",
        },
      },
      {
        type: "outcome",
        id: "outcome",
        heading: "Launch outcome",
        body:
          "The website was launched with its own content and presentation, a working e-commerce experience, and the SEO foundations required for crawling, indexing, and ongoing monitoring.",
      },
    ],
    nextProject: {
      label: "Back to selected work",
      href: "/#work",
    },
  },
];

export const featuredProjects = projects
  .filter(
    (project) => project.status === "published" && project.featured,
  )
  .sort((a, b) => a.order - b.order);

export const publishedProjects = projects
  .filter((project) => project.status === "published")
  .sort((a, b) => a.order - b.order);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
