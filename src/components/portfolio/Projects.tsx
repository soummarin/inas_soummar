import { motion } from "framer-motion";
import { Section } from "./Section";
import { Github, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { FEATURED_PROJECTS } from "@/data/projects";

// Clean, verified metrics directly from project results data
const PROJECT_METRICS: Record<string, { value: string; label: string }> = {
  quizor: { value: "99.5%", label: "Sheet segmentation mAP@50" },
  deepguard: { value: "98.7%", label: "LightGBM F1-score (5-class)" },
  "text-summarization": { value: "0.213", label: "ROUGE-2 (+89% vs baseline)" },
  "ai-colorization": { value: "16.7M", label: "Parameters (best model)" },
};

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Projects"
      title="Featured work, real results."
      description="A selection of my strongest AI, Computer Vision, and NLP projects. All open-source on GitHub."
    >
      {/* 2×2 editorial grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {FEATURED_PROJECTS.map((p, i) => {
          const metric = PROJECT_METRICS[p.slug];
          const num = String(i + 1).padStart(2, "0");

          return (
            <motion.article
              key={p.slug}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="group relative rounded-xl border border-white/10 dark:border-white/12 bg-card p-7 md:p-8 flex flex-col hover:border-primary/50 transition-all duration-300 shadow-sm"
            >
              {/* Subtle number watermark */}
              <div
                className="absolute top-4 right-5 font-display text-[6.5rem] leading-none text-white/[0.04] dark:text-white/[0.05] group-hover:text-primary/[0.08] transition-colors duration-300 select-none pointer-events-none"
                aria-hidden="true"
              >
                {num}
              </div>

              {/* Top row: clearly visible index badge + prominent category label */}
              <div className="flex items-center justify-between gap-4 mb-5">
                <span className="font-mono text-xs font-semibold text-primary px-2.5 py-1 rounded-md bg-primary/10 border border-primary/25 tracking-wide">
                  {num}
                </span>
                <span className="font-mono text-xs font-semibold text-primary tracking-wider uppercase text-right max-w-[200px]">
                  {p.tag}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-2xl md:text-3xl text-foreground font-semibold leading-snug group-hover:text-primary transition-colors duration-200">
                {p.title}
              </h3>

              {/* Key metric — prominent display */}
              {metric && (
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="metric-display">{metric.value}</span>
                  <span className="font-mono text-xs font-medium text-muted-foreground pb-0.5 max-w-[220px] leading-snug">
                    {metric.label}
                  </span>
                </div>
              )}

              {/* Description — high contrast and readability */}
              <p className="mt-4 text-[15px] text-muted-foreground leading-relaxed flex-1 font-sans font-normal">
                {p.description}
              </p>

              {/* Tech stack — individual pill tags for distinct visibility */}
              <div className="mt-6 flex flex-wrap gap-2">
                {p.stack.slice(0, 6).map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs font-medium px-2.5 py-1 rounded-md bg-white/[0.05] dark:bg-white/[0.06] border border-white/10 dark:border-white/12 text-foreground/90"
                  >
                    {s}
                  </span>
                ))}
                {p.stack.length > 6 && (
                  <span className="font-mono text-xs font-medium px-2 py-1 rounded-md text-muted-foreground">
                    +{p.stack.length - 6}
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${p.title} source code on GitHub`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
                >
                  <Github className="h-4 w-4" />
                  Code
                </a>
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary/80 transition-colors duration-200 focus-ring group/link"
                >
                  View details
                  <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Explore all — editorial text link */}
      <div className="flex items-center gap-4 pt-6 border-t border-border">
        <Link
          to="/projects"
          className="group inline-flex items-center gap-2 font-display text-2xl md:text-3xl text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
        >
          Explore all projects
          <ArrowRight className="h-6 w-6 group-hover:translate-x-2 transition-transform duration-200" />
        </Link>
      </div>
    </Section>
  );
}
