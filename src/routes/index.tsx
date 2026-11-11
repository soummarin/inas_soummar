import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { FeaturedCertificates } from "@/components/portfolio/FeaturedCertificates";
import { ContactCTA } from "@/components/portfolio/ContactCTA";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inas Soummar | AI & Data Science Engineer" },
      {
        name: "description",
        content:
          "Inas Soummar — Final-Year AI & Data Science Engineering Student at ESI-SBA. Building Computer Vision systems, NLP pipelines, and ML applications. Seeking an AI / Data Science internship starting January 2027.",
      },
      { property: "og:title", content: "Inas Soummar | AI & Data Science Engineer" },
      {
        property: "og:description",
        content:
          "Final-Year AI & Data Science Engineering Student at ESI-SBA. Projects in Computer Vision, NLP Transformers, and Machine Learning.",
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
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
