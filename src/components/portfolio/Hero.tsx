import { motion, type Variants } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { AVAILABILITY, EMAIL } from "@/data/site";

// Subtle orange signal wave accent for the card caption
function WaveAccent() {
  return (
    <svg
      viewBox="0 0 60 16"
      className="w-14 h-4 text-primary shrink-0"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 8 C 8 2, 14 14, 20 8 C 26 2, 32 14, 38 8 C 44 2, 50 14, 58 8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const stagger: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
};

const item: Variants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-24 pb-12 md:pt-28 md:pb-16 min-h-[60vh] md:min-h-[65vh] flex items-center overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6 w-full">
        <div className="grid lg:grid-cols-[1.3fr_auto] gap-10 lg:gap-14 items-center">
          {/* Left: Headline & Bio */}
          <motion.div
            variants={stagger}
            initial="initial"
            animate="animate"
            className="flex flex-col gap-6"
          >
            <motion.div variants={item} className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="accent-mono text-xs">ESI-SBA · 2022–2027</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-primary">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary " />
                </span>
                {AVAILABILITY}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-[clamp(40px,5.2vw,72px)] leading-[1.05] tracking-tight text-foreground lg:whitespace-nowrap"
            >
              Inas Soummar
            </motion.h1>

            <motion.p
              variants={item}
              className="text-[18px] md:text-[20px] text-muted-foreground leading-relaxed max-w-[58ch] font-sans"
            >
              I&apos;m a final-year AI &amp; Data Science engineering student at ESI-SBA. I build
              machine learning applications from model to interface, including a chest X&#8209;ray
              classifier, a trilingual hotel chatbot and an exam grader that works from a phone
              photo.
            </motion.p>

            <motion.div variants={item} className="flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 text-sm font-semibold hover:opacity-90 transition-opacity focus-ring shadow-sm"
              >
                <span>View projects</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <a
                href="/Inas_Soummar_CV.pdf"
                download="Inas_Soummar_CV.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card/60 dark:bg-card/80 text-foreground px-5 text-sm font-medium hover:border-primary/50 hover:bg-card transition-all focus-ring"
              >
                <Download className="h-4 w-4 text-primary" />
                <span>Download CV</span>
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus-ring"
              >
                <span>Get in touch</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right: Framed Profile Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-start lg:justify-end"
          >
            <div className="w-[240px] sm:w-[260px] md:w-[280px] rounded-2xl border border-border bg-card p-3 shadow-md hover:border-primary/40 transition-colors">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-muted">
                <img
                  src="/photo.webp"
                  width={640}
                  height={640}
                  alt="Portrait of Inas Soummar"
                  className="w-full h-full object-cover object-[center_20%]"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <div className="mt-3 px-1.5 flex items-center justify-between">
                <div className="font-mono text-[11px] text-muted-foreground">
                  ESI-SBA · AI &amp; Data Science
                </div>
                <WaveAccent />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
