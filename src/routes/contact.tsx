import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Inas Soummar" },
      {
        name: "description",
        content:
          "Get in touch with Inas Soummar — AI & Data Science Engineering Student seeking an internship starting January 2027.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pt-20">
      <Contact />
    </div>
  );
}
