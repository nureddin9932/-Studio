import Navigation from "@/components/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Portfolio from "@/components/sections/Portfolio";
import WhyChooseMe from "@/components/sections/WhyChooseMe";
import Skills from "@/components/sections/Skills";
import Stats from "@/components/sections/Stats";
import Offices from "@/components/sections/Offices";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <WhyChooseMe />
      <Skills />
      <Stats />
      <Offices />
      <CTA />
      <Footer />
    </div>
  );
}
