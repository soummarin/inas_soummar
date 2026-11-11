import { Section } from "./Section";
import { motion } from "framer-motion";
import { Globe, Smartphone, Brain, Workflow, Rocket } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    text: "Production-grade web apps with Next.js, React and TypeScript.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    text: "Cross-platform apps with Flutter & React Native.",
  },
  {
    icon: Brain,
    title: "AI Integration",
    text: "Embed LLMs, vision and ML models into your product.",
  },
  {
    icon: Workflow,
    title: "Automation",
    text: "Internal tools, scripts and AI agents that save hours.",
  },
  {
    icon: Rocket,
    title: "Startup MVPs",
    text: "From idea to launched product in weeks, not months.",
  },
];

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title={
        <>
          How I can <span className="text-gradient">help you ship.</span>
        </>
      }
      description="Freelance services for founders, startups and teams who want to move fast without cutting corners."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="glass-card p-6 group hover:border-primary/30 hover:-translate-y-1"
            >
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 inline-flex items-center justify-center border border-white/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
              <div className="mt-4 inline-flex items-center text-xs font-mono text-primary opacity-0 group-hover:opacity-100 transition">
                AVAILABLE →
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
