import { Section } from "./Section";
import { motion } from "framer-motion";

const items = [
  {
    status: "Shipping",
    title: "AI Study Companion",
    text: "A mobile app that turns lecture notes into adaptive learning paths.",
  },
  {
    status: "Exploring",
    title: "Autonomous Agents",
    text: "Multi-agent systems that can browse, plan and execute real tasks.",
  },
  {
    status: "Researching",
    title: "On-device ML",
    text: "Privacy-first inference on mobile with quantized models.",
  },
  {
    status: "Dreaming",
    title: "Future Startup",
    text: "An AI-native productivity tool. More soon.",
  },
];

const statusColor: Record<string, string> = {
  Shipping: "text-primary border-primary/40",
  Exploring: "text-accent border-accent/40",
  Researching: "text-secondary border-secondary/40",
  Dreaming: "text-muted-foreground border-white/20",
};

export function NowBuilding() {
  return (
    <Section
      id="now"
      eyebrow="/now"
      title={
        <>
          Currently <span className="text-gradient">building.</span>
        </>
      }
      description="A living section — what I'm shipping, exploring and dreaming about right now."
    >
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass-card p-6 flex gap-5 items-start"
          >
            <span
              className={`text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded-full border ${statusColor[it.status]}`}
            >
              {it.status}
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold">{it.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{it.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
