import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { Projects } from "@/components/sections/Projects";
import { Clients } from "@/components/sections/Clients";
import { Why } from "@/components/sections/Why";
import { About } from "@/components/sections/About";
import { Cta } from "@/components/sections/Cta";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <Services />
      <Projects />
      <Clients />
      <Why />
      <About />
      <Cta />
      <ContactSection />
    </main>
  );
}
