import { Section } from "./Section";
import { motion } from "framer-motion";
import { Bot, Eye, Cpu, Wand2 } from "lucide-react";

const items = [
  {
    icon: Bot,
    title: "Conversational Agents",
    text: "Multi-tool LLM assistants with memory, retrieval and structured tool calling.",
  },
  {
    icon: Eye,
    title: "Computer Vision",
    text: "Real-time detection, OCR and image understanding pipelines deployed to mobile.",
  },
  {
    icon: Cpu,
    title: "Machine Learning",
    text: "Custom models for classification, recommendation and time-series forecasting.",
  },
  {
    icon: Wand2,
    title: "Generative AI",
    text: "Image, text and audio generation flows integrated into product experiences.",
  },
];

export function AIShowcase() {
  return (
    <Section
      id="ai"
      eyebrow="AI Showcase"
      title={
        <>
          Intelligence woven into <span className="text-gradient">products.</span>
        </>
      }
      description="Where machine learning stops being a demo and starts being a feature people rely on."
    >
      <div className="relative glass-card p-8 md:p-12 overflow-hidden">
        <div className="absolute -top-32 -right-32 h-80 w-80 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

        <div className="grid md:grid-cols-2 gap-8 relative">
          {/* Architecture diagram */}
          <div className="relative h-80 md:h-full min-h-[20rem] rounded-2xl bg-background/40 border border-white/10 p-6 overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-50" />
            <div className="relative h-full flex flex-col items-center justify-between">
              <Node label="User" />
              <Connector />
              <Node label="LLM Orchestrator" highlight />
              <div className="flex gap-3 w-full">
                <Connector vertical={false} />
              </div>
              <div className="grid grid-cols-3 gap-3 w-full">
                <Node label="Vector DB" small />
                <Node label="Tools" small />
                <Node label="Memory" small />
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {items.map((it, i) => {
              const Icon = it.icon;
              return (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 hover:border-primary/30 transition"
                >
                  <div className="h-9 w-9 rounded-lg bg-primary/15 inline-flex items-center justify-center">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <h4 className="mt-3 font-display text-base font-semibold">{it.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{it.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

function Node({
  label,
  highlight,
  small,
}: {
  label: string;
  highlight?: boolean;
  small?: boolean;
}) {
  return (
    <div
      className={`rounded-xl px-4 ${small ? "py-2 text-xs" : "py-3 text-sm"} font-mono w-full text-center border ${
        highlight
          ? "bg-primary/10 border-primary/40 text-primary glow-primary"
          : "bg-white/[0.04] border-white/10 text-muted-foreground"
      }`}
    >
      {label}
    </div>
  );
}

function Connector({ vertical = true }: { vertical?: boolean }) {
  return (
    <div
      className={
        vertical
          ? "h-6 w-px bg-gradient-to-b from-primary/60 to-transparent"
          : "w-full h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
      }
    />
  );
}
