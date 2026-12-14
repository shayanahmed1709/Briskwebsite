import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import IndustriesFan from "@/components/IndustriesFan";
import ThreatIntel from "@/components/ThreatIntel";
import CaseStudies from "@/components/CaseStudies";
import Contact from "@/components/Contact";
import StatsBar from "@/components/StatsBar";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Cybersecurity + Digital Products",
  description:
    "BRISK delivers AI-powered cybersecurity and custom digital products so your business stays protected, operates smarter, and builds faster.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <main>
        <section id="home">
          <Hero />
        </section>
        <StatsBar />
        <section id="about" className="overflow-x-clip">
          <About />
        </section>
        <section id="services">
          <Services />
        </section>
        <IndustriesFan />
        <section id="threat-intelligence">
          <ThreatIntel />
        </section>
        <section id="case-studies">
          <CaseStudies />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
    </>
  );
}
