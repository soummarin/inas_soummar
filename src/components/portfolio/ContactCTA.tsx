import { Section } from "./Section";
import { Mail, Github, Linkedin, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function ContactCTA() {
  return (
    <Section id="contact-cta" eyebrow="Get In Touch" title="Let's connect.">
      <div className="grid md:grid-cols-[1fr_auto] gap-8 items-end">
        <div>
          {/* Large email — DM Serif Display */}
          <a
            href="mailto:inassoummar05@gmail.com"
            className="group block font-display text-2xl md:text-3xl lg:text-4xl text-foreground hover:text-primary transition-colors duration-250 focus-ring link-underline"
          >
            inassoummar05@gmail.com
          </a>

          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
            Seeking an AI / Data Science internship starting{" "}
            <span className="text-foreground font-medium">January 2027</span>. Open to
            collaborations and project discussions.
          </p>

          {/* Social links */}
          <div className="mt-6 flex items-center gap-6">
            <a
              href="https://github.com/soummarin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/inas-soummar-79b4b7432"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="mailto:inassoummar05@gmail.com"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </div>

        {/* Send message CTA */}
        <Link
          to="/contact"
          className="group inline-flex items-center gap-2 font-display text-xl text-muted-foreground hover:text-foreground transition-colors duration-250 focus-ring shrink-0"
        >
          Send a message
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>
    </Section>
  );
}
