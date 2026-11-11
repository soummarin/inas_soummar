import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Section } from "@/components/portfolio/Section";
import { CERTIFICATES } from "@/data/certificates";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates | Inas Soummar" },
      {
        name: "description",
        content:
          "Verified credentials in Computer Vision, Machine Learning, Data Visualization, and Healthcare AI from Kaggle, IBM, and University of Helsinki.",
      },
    ],
  }),
  component: CertificatesPage,
});

function CertificatesPage() {
  const [showAll, setShowAll] = useState(false);

  // Split certificates: priority tier shown first, secondary tier revealed on "Show more"
  const priorityCerts = CERTIFICATES.filter((c) => c.isPriority).sort(
    (a, b) => a.priorityOrder - b.priorityOrder,
  );
  const secondaryCerts = CERTIFICATES.filter((c) => !c.isPriority).sort(
    (a, b) => a.priorityOrder - b.priorityOrder,
  );

  const visibleCerts = showAll ? [...priorityCerts, ...secondaryCerts] : priorityCerts;
  const remainingCount = secondaryCerts.length;

  return (
    <Section
      eyebrow="Certificates"
      title="Verified credentials."
      description="Certificates from Kaggle, IBM, and University of Helsinki covering Computer Vision, Machine Learning, Data Visualization, and Healthcare AI."
      className="pt-36"
    >
      <div className="divide-y divide-border">
        {visibleCerts.map((cert, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i * 0.04, 0.3) }}
              className="py-7 grid md:grid-cols-[48px_1fr_auto] gap-4 md:gap-6 items-center group"
            >
              {/* Number */}
              <span className="font-mono text-sm text-primary/70 font-semibold select-none">
                {num}
              </span>

              {/* Title & issuer */}
              <div>
                <h2 className="font-display text-xl text-foreground leading-snug group-hover:text-primary transition-colors duration-200">
                  {cert.title}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                    {cert.issuer}
                  </span>
                  {cert.isPriority && (
                    <span className="inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-mono font-medium bg-primary/10 text-primary border border-primary/20">
                      Core AI / ML
                    </span>
                  )}
                </div>
              </div>

              {/* Direct View Action */}
              <a
                href={cert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 hover:bg-primary hover:text-primary-foreground px-4 py-2 font-mono text-xs font-medium text-primary transition-all duration-200 focus-ring shrink-0"
                aria-label={`View ${cert.title} credential from ${cert.issuer} (opens directly in new tab)`}
              >
                <span>View credential</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </motion.div>
          );
        })}
      </div>

      {/* Show more / Show less toggle */}
      {secondaryCerts.length > 0 && (
        <div className="mt-10 pt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 dark:border-white/14 bg-card/80 hover:bg-card px-6 py-3 text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-all duration-200 focus-ring shadow-sm"
          >
            {showAll ? (
              <>
                <span>Show fewer certificates</span>
                <ChevronUp className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
              </>
            ) : (
              <>
                <span>Show more certificates</span>
                <span className="rounded-full bg-primary/15 text-primary text-xs px-2 py-0.5 font-mono">
                  +{remainingCount}
                </span>
                <ChevronDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              </>
            )}
          </button>
        </div>
      )}
    </Section>
  );
}
