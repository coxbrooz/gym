
import { Hero } from "@/components/Hero";
import { TrustedBrands } from "@/components/TrustedBrands";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <TrustedBrands />
      <Services />
      <About />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
