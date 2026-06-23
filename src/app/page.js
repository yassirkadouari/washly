import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import EcoImpact from "@/components/EcoImpact";
import MarketBMC from "@/components/MarketBMC";
import Simulator from "@/components/Simulator";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <Pricing />
      <EcoImpact />
      <MarketBMC />
      <Simulator />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
