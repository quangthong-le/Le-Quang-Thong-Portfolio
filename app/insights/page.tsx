import type { Metadata } from "next";
import { Footer } from "@/app/components/Footer";
import { Header } from "@/app/components/Header";
import { InsightsPageContent } from "@/app/components/InsightsPageContent";
import { siteContent } from "@/src/content/site";

const title = "Insights and Content Writing - Le Quang Thong";
const description =
  "English and Vietnamese writing across technology, cybersecurity, gaming, entertainment, coffee knowledge, and product content.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  ...(siteContent.productionUrl
    ? { alternates: { canonical: "/insights" } }
    : {}),
  openGraph: {
    title,
    description,
    type: "website",
  },
};

export default function InsightsPage() {
  return (
    <>
      <Header />
      <InsightsPageContent />
      <Footer />
    </>
  );
}
