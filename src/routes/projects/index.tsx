import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Section } from "@/components/portfolio/Section";
import { PROJECTS, type ProjectCategory } from "@/data/projects";

const ALL_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Computer Vision",
  "NLP",
  "ML",
  "Generative AI",
];

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects | Inas Soummar" },
      {
        name: "description",
        content: "All AI, Machine Learning, Computer Vision and NLP projects by Inas Soummar.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered = selected === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === selected);

  return (
    <Section
      eyebrow="All Projects"
      title="Open-source AI work."
      description="Every project I've built — from Computer Vision pipelines to NLP systems and ML experiments. All open-source on GitHub."
      className="pt-36"
    >
      {/* Filter chips — text pill style */}
      <div className="mb-10 flex flex-wrap items-center gap-2">
        {ALL_CATEGORIES.map((cat) => {
          const isSelected = selected === cat;
          const count =
            cat === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              aria-pressed={isSelected}
              className={`relative px-4 py-1.5 rounded-full text-xs font-mono transition-all duration-200 flex items-center gap-2 border focus-ring ${
                isSelected
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat}
              <span
                className={`text-[10px] font-mono px-1.5 rounded-full ${
                  isSelected
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "bg-border/50 text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.article
              layout
              key={p.slug}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="group rounded-xl border border-white/10 dark:border-white/12 bg-card p-6 flex flex-col hover:border-primary/50 transition-all duration-300 shadow-sm"
            >
              {/* Category tag */}
              <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
                <span className="font-mono text-xs font-semibold text-primary uppercase tracking-wider">
                  {p.tag}
                </span>
                {p.featured && (
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full border border-primary/40 text-primary bg-primary/10">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="font-display text-xl text-foreground font-semibold leading-snug group-hover:text-primary transition-colors duration-200">
                {p.title}
              </h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed flex-1 font-sans">
                {p.description}
              </p>

              {/* Tech stack */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.slice(0, 5).map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs font-medium px-2 py-0.5 rounded bg-white/[0.05] dark:bg-white/[0.06] border border-white/10 dark:border-white/12 text-foreground/90"
                  >
                    {s}
                  </span>
                ))}
                {p.stack.length > 5 && (
                  <span className="font-mono text-xs font-medium px-1.5 py-0.5 text-muted-foreground">
                    +{p.stack.length - 5}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="mt-5 pt-4 border-t border-border flex items-center gap-5">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${p.title} on GitHub`}
                  className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-primary transition-colors duration-200 focus-ring group/link"
                >
                  Details
                  <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
