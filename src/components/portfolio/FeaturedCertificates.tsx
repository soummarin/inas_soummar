import { Section } from "./Section";
import { ExternalLink } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { FEATURED_CERTS } from "@/data/certificates";

export function FeaturedCertificates() {
  return (
    <Section
      id="certificates"
      eyebrow="Certificates"
      title="Continuous learning."
      description="A selection of verified credentials from Kaggle, IBM, and University of Helsinki."
    >
      {/* Editorial numbered list */}
      <div className="divide-y divide-border mb-10">
        {FEATURED_CERTS.map((cert, i) => {
          const num = String(i + 1).padStart(2, "0");
          return (
            <div
              key={cert.id}
              className="py-7 grid md:grid-cols-[48px_1fr_auto] gap-4 md:gap-6 items-center group"
            >
              {/* Number */}
              <span className="font-mono text-sm text-primary/70 font-semibold select-none">
                {num}
              </span>

              {/* Content */}
              <div>
                <h3 className="font-display text-xl text-foreground leading-snug group-hover:text-primary transition-colors duration-200">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  {cert.issuer}
                </p>
              </div>

              {/* Credential direct link */}
              <a
                href={cert.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${cert.title} credential directly (opens in new tab)`}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 hover:bg-primary hover:text-primary-foreground px-4 py-1.5 font-mono text-xs font-medium text-primary transition-all duration-200 focus-ring shrink-0"
              >
                <span>View credential</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          );
        })}
      </div>

      {/* View all link */}
      <Link
        to="/certificates"
        className="group inline-flex items-center gap-2 font-display text-xl text-muted-foreground hover:text-foreground transition-colors duration-250 focus-ring"
      >
        <span>View all certificates</span>
        <span className="group-hover:translate-x-1 transition-transform">→</span>
      </Link>
    </Section>
  );
}
