import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WaaromWedeploy, HomeVision } from "@/components/WaaromWedeploy";
import { ExpertiseAreas } from "@/components/ExpertiseAreas";
import { VacaturePreview } from "@/components/VacaturePreview";
import { ContactSection } from "@/components/ContactSection";
import { ProfessionalPreview } from "@/components/ProfessionalCards";
import { FAQ } from "@/components/PageLayout";
import { homeFAQ } from "@/data/page-faqs";
import { Footer } from "@/components/Footer";

export function Home() {
  return (
    <div className="brand-site home-shell min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <WaaromWedeploy />
        <ExpertiseAreas />
        <HomeVision />
        <ProfessionalPreview />
        <VacaturePreview />
        <FAQ items={homeFAQ} />
        <ContactSection showProfile heading="Laten we kennismaken." />
      </main>
      <Footer />
    </div>
  );
}
