import { Section } from "./Section";
import { motion } from "framer-motion";
import { Award, Trophy, BookOpen, Star } from "lucide-react";

const experience = [
  {
    role: "Freelance Full-Stack Developer",
    org: "Remote · Clients worldwide",
    period: "2024 — Present",
    text: "Designing and shipping AI-powered web and mobile applications for startups.",
  },
  {
    role: "AI Engineer Intern",
    org: "Tech startup · Algeria",
    period: "2024",
    text: "Built LLM-powered tools, vector pipelines and prototyped intelligent assistants.",
  },
  {
    role: "Computer Science Student",
    org: "University of Tlemcen",
    period: "2021 — Present",
    text: "Software engineering, AI and human-computer interaction.",
  },
];

const achievements = [
  { icon: Trophy, label: "Hackathon Finalist", sub: "AI Innovation Challenge 2024" },
  { icon: Award, label: "Top Contributor", sub: "Open Source · 2024" },
  { icon: BookOpen, label: "Google ML Specialization", sub: "Certified 2024" },
  { icon: Star, label: "Dean's List", sub: "Academic Excellence" },
];

export function Journey() {
  return (
    <Section
      id="journey"
      eyebrow="Career & Achievements"
      title={
        <>
          Milestones on the <span className="text-gradient">roadmap.</span>
        </>
      }
      description="A snapshot of experiences, achievements and recognitions along the way."
    >
      <div className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-4">
          {experience.map((e, i) => (
            <motion.div
              key={e.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card p-6 hover:border-primary/30"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                <span className="text-xs font-mono text-primary">{e.period}</span>
              </div>
              <div className="text-sm text-muted-foreground mt-1">{e.org}</div>
              <p className="mt-3 text-muted-foreground leading-relaxed">{e.text}</p>
            </motion.div>
          ))}
        </div>
        <div className="lg:col-span-2 grid grid-cols-2 gap-3">
          {achievements.map((a, i) => {
            const Icon = a.icon;
            return (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass-card p-5 text-center"
              >
                <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 inline-flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="mt-3 font-display text-sm font-semibold">{a.label}</div>
                <div className="text-[11px] text-muted-foreground mt-1">{a.sub}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
