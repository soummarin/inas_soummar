import { ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { DEV_PORTFOLIO_URL } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-border mt-6">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
        {/* Left: Name + tagline */}
        <div>
          <span className="font-display text-sm text-foreground">Inas Soummar</span>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            AI & Data Science Engineering Student
          </p>
          <a
            href={DEV_PORTFOLIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors duration-200 focus-ring"
          >
            Web development portfolio <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        {/* Center: copyright */}
        <p className="font-mono text-xs text-muted-foreground sm:text-center">
          © {year} Inas Soummar
        </p>

        {/* Right: social links */}
        <div className="flex items-center gap-4 sm:justify-end">
          <a
            href="mailto:inassoummar05@gmail.com"
            aria-label="Email"
            className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/soummarin"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="https://linkedin.com/in/inas-soummar-79b4b7432"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
