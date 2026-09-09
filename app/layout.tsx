import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { siteContent } from "@/src/content/site";
import { InlineScript } from "./components/InlineScript";
import "./globals.css";

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

const title = siteContent.metadata.title;
const description = siteContent.metadata.description;
const metadataBase = new URL(siteContent.productionUrl ?? "http://localhost:3000");
const themeInitializationScript = `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase,
  ...(siteContent.productionUrl
    ? {
        alternates: { canonical: "/" },
      }
    : {}),
  title: {
    default: title,
    template: `%s | ${siteContent.person.name}`,
  },
  description,
  applicationName: `${siteContent.person.name} Portfolio`,
  keywords: [
    "SEO Specialist",
    "content audits",
    "Website architecture",
    "SEO strategy",
    "UX/UI planning",
    "WordPress implementation",
    "technical SEO",
    "Ho Chi Minh City",
  ],
  authors: [{ name: siteContent.person.name }],
  creator: siteContent.person.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title,
    description,
    siteName: `${siteContent.person.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7f8" },
    { media: "(prefers-color-scheme: dark)", color: "#101318" },
  ],
};

function PersonStructuredData() {
  const person = siteContent.person;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    jobTitle: person.role,
    email: `mailto:${person.email}`,
    telephone: person.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ho Chi Minh City",
      addressCountry: "VN",
    },
    knowsAbout: [
      "Search engine optimization",
      "Keyword research",
      "Search intent analysis",
      "SEO content planning",
      "WordPress publishing",
      "On-page SEO",
      "Technical SEO checks",
      "Information architecture",
      "UX/UI planning",
      "Website implementation",
    ],
    ...(siteContent.productionUrl ? { url: siteContent.productionUrl } : {}),
    ...(person.socialLinks.length
      ? { sameAs: person.socialLinks.map((social) => social.url) }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable}`}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeInitializationScript} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <PersonStructuredData />
      </body>
    </html>
  );
}
