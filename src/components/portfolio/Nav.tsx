import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Github, Linkedin, Menu, X, ExternalLink, Sun, Moon } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { DEV_PORTFOLIO_URL } from "@/data/site";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { to: "/", label: "Home", exact: true },
  { to: "/projects", label: "Projects" },
  { to: "/certificates", label: "Certificates" },
  { to: "/contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function isActive(to: string, exact?: boolean) {
    if (exact) return currentPath === to;
    return currentPath.startsWith(to);
  }

  return (
    <>
      {/* Scroll progress line */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-[1.5px] origin-left bg-primary z-[60]"
      />

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1200px] px-5 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo — text only, no gradient box */}
          <Link
            to="/"
            aria-label="Inas Soummar — Home"
            className="flex items-center gap-3 group focus-ring"
          >
            <span className="font-display text-sm text-primary leading-none select-none">IS</span>
            <span className="h-4 w-px bg-border" aria-hidden="true" />
            <span className="font-sans text-sm font-medium text-foreground/80 group-hover:text-foreground transition-colors duration-200">
              Inas Soummar
            </span>
          </Link>

          {/* Desktop nav — animated underline links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className={`relative text-sm py-1 transition-colors duration-200 focus-ring ${
                  isActive(l.to, l.exact)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
                {/* Active / hover underline */}
                <span
                  className={`absolute bottom-0 left-0 h-px bg-primary transition-all duration-250 ${
                    isActive(l.to, l.exact) ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
            <a
              href={DEV_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm py-1 text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
            >
              Dev portfolio <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring rounded-sm"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Social links */}
            <a
              href="https://github.com/soummarin"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring rounded-sm"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com/in/inas-soummar-79b4b7432"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring rounded-sm"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            {/* View CV — text button with arrow */}
            <a
              href="/Inas_Soummar_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View CV (opens in new tab)"
              className="hidden sm:inline-flex items-center gap-1 ml-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors duration-200 focus-ring"
            >
              View CV <ExternalLink className="h-3 w-3" />
            </a>

            {/* Mobile hamburger */}
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((s) => !s)}
              className="md:hidden h-8 w-8 inline-flex items-center justify-center text-foreground focus-ring rounded-sm"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="md:hidden fixed inset-0 z-40 bg-background/97 backdrop-blur-md flex flex-col pt-20 px-6 pb-8"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={`block py-3 font-display text-3xl transition-colors duration-200 focus-ring ${
                    isActive(l.to, l.exact)
                      ? "text-primary"
                      : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="mt-auto pt-8 border-t border-border flex flex-col gap-4">
            <a
              href={DEV_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary focus-ring"
            >
              Dev portfolio <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="/Inas_Soummar_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary focus-ring"
            >
              View CV <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/soummarin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/inas-soummar-79b4b7432"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <button
                onClick={toggle}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 focus-ring"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
