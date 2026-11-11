import { Section } from "./Section";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
  {
    quote:
      "Inas turned our vague AI idea into a shipping product in three weeks. Rare combination of taste and speed.",
    name: "Founder",
    role: "Early-stage SaaS",
  },
  {
    quote: "One of the few engineers who cares about pixels and architecture in equal measure.",
    name: "CTO",
    role: "FinTech startup",
  },
  {
    quote: "Clear communication, premium output. Would work with again in a heartbeat.",
    name: "Product Lead",
    role: "Mobile-first agency",
  },
];

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Kind Words"
      title={
        <>
          What collaborators <span className="text-gradient">say.</span>
        </>
      }
    >
      <div className="grid md:grid-cols-3 gap-4">
        {items.map((t, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="glass-card p-6 flex flex-col"
          >
            <Quote className="h-5 w-5 text-primary" />
            <blockquote className="mt-4 text-sm text-foreground/90 leading-relaxed">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-6 pt-4 border-t border-white/5">
              <div className="font-display text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground">{t.role}</div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </Section>
  );
}
