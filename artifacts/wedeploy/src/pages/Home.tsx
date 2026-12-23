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
    <div className="home-shell min-h-screen flex flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <WaaromWedeploy />
        <ExpertiseAreas />
        <HomeVision />
        <ProfessionalPreview />
        <VacaturePreview />
        <FAQ items={homeFAQ} />
        <section className="brand-contact-band"><div className="container mx-auto"><h2>Laten we kennismaken.</h2><p>Vertel ons wat je zoekt. We denken graag met je mee.</p><a className="brand-button brand-button-primary" href="#contact">Neem contact op</a></div></section>
        <ContactSection showProfile heading="Hoe kunnen we je helpen?" />
      </main>
      <Footer />
    </div>
  );
}
