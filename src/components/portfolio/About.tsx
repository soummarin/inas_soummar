import { motion } from "framer-motion";
import { Section } from "./Section";
import { GraduationCap, Code2, Rocket, Brain, Sparkles, Target } from "lucide-react";

const timeline = [
  {
    icon: GraduationCap,
    year: "2021",
    title: "First Lines of Code",
    text: "Started programming as a curious student — fell in love with the moment logic becomes a product.",
  },
  {
    icon: Code2,
    year: "2022",
    title: "Building Real Projects",
    text: "Shipped my first full-stack apps with React, Node and Firebase. Discovered the joy of users.",
  },
  {
    icon: Brain,
    year: "2023",
    title: "The AI Awakening",
    text: "Dove into machine learning, computer vision and the new wave of generative AI.",
  },
  {
    icon: Rocket,
    year: "2024",
    title: "Mobile & Production",
    text: "Built and launched mobile applications with Flutter and React Native for real clients.",
  },
  {
    icon: Sparkles,
    year: "2025",
    title: "AI-Powered Products",
    text: "Designing intelligent assistants and autonomous workflows that turn ideas into systems.",
  },
  {
    icon: Target,
    year: "Next",
    title: "Future Founder",
    text: "On the path to building a product company at the intersection of AI, design and craft.",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="The Story"
      title={
        <>
          Not a biography. <span className="text-gradient">A journey.</span>
        </>
      }
      description="From a curious student writing her first line of code to building AI-powered products — every chapter compounding into the next."
    >
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
        <div className="space-y-12">
          {timeline.map((item, i) => {
            const Icon = item.icon;
            const left = i % 2 === 0;
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={`relative grid md:grid-cols-2 gap-6 items-center ${
                  left ? "" : "md:[&>*:first-child]:order-2"
                }`}
              >
                <div className={`${left ? "md:text-right md:pr-12" : "md:pl-12"} pl-12 md:pl-0`}>
                  <div className="font-mono text-xs text-primary tracking-widest">{item.year}</div>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
                <div className={`${left ? "md:pl-12" : "md:pr-12 md:text-right"} hidden md:block`}>
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl glass">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
                {/* Center dot */}
                <div className="absolute left-4 md:left-1/2 top-2 -translate-x-1/2">
                  <div className="h-3 w-3 rounded-full bg-primary glow-primary" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
