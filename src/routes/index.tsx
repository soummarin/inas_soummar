import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { FeaturedCertificates } from "@/components/portfolio/FeaturedCertificates";
import { ContactCTA } from "@/components/portfolio/ContactCTA";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <Education />
      <Skills />
      <Experience />
      <FeaturedCertificates />
      <ContactCTA />
    </>
  );
}
