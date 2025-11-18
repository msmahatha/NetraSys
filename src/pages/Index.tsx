import Navigation from "@/components/Navigation";
import HeroFuture from "@/components/HeroFuture";
import About from "@/components/About";
import TechEcosystem from "@/components/TechEcosystem";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import TeamOrbs from "@/components/TeamOrbs";
import ContactTerminal from "@/components/ContactTerminal";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import CookieConsent from "@/components/CookieConsent";

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEO />
      <Navigation />
      <CookieConsent />
      <main>
        <HeroFuture />
        <div id="about">
          <About />
        </div>
        <div id="ecosystem">
          <TechEcosystem />
        </div>
        <div id="services">
          <Services />
        </div>
        <div id="cases">
          <CaseStudies />
        </div>
        <div id="team">
          <TeamOrbs />
        </div>
        <div id="contact">
          <ContactTerminal />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
