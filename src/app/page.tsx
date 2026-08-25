import Hero from "@/components/Hero";
import ServicesProvided from "@/components/ServicesProvided";
import Skills from "@/components/Skills";
import TechStack from "@/components/TechStack";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />

      {/* Services Provided Section */}
      <ServicesProvided />

      {/* Tech Stack Slider */}
      <section className="container mx-auto px-6">
        <TechStack />
      </section>

      {/* Skills Section */}
      <Skills />
    </div>
  );
}
