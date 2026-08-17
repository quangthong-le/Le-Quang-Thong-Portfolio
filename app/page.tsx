import { Capabilities } from "./components/Capabilities";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowIWork } from "./components/HowIWork";
import { SearchResultsSnapshot } from "./components/SearchResultsSnapshot";
import { SelectedInsights } from "./components/SelectedInsights";
import { SelectedWork } from "./components/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <HowIWork />
        <SelectedWork />
        <SearchResultsSnapshot />
        <SelectedInsights />
        <Capabilities />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
