
import { Hero } from "@/components/Hero";
import { TrustedBrands } from "@/components/TrustedBrands";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingElements } from "@/components/FloatingElements";
import { ModernParticles } from "@/components/ModernParticles";
import { SEO } from "@/components/SEO";

const Index = () => {
  return (
    <>
      {/* SEO Component for dynamic meta tags */}
      <SEO />
      
      {/* Semantic HTML5 structure for better SEO */}
      <div className="min-h-screen relative overflow-hidden">
        <FloatingElements />
        <ModernParticles />
        
        {/* Header with navigation */}
        <Header />
        
        {/* Main content area */}
        <main>
          {/* Hero section */}
          <section aria-label="Hero banner">
            <Hero />
          </section>
          
          {/* Trusted brands section */}
          <section aria-label="Trusted brands and partners">
            <TrustedBrands />
          </section>
          
          {/* Services section */}
          <section aria-label="Financial services offered" id="services">
            <Services />
          </section>
          
          {/* About section */}
          <section aria-label="About Imprimatur Kenya" id="about">
            <About />
          </section>
          
          {/* Contact section */}
          <section aria-label="Contact information" id="contact">
            <Contact />
          </section>
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Index;
