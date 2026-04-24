import { motion } from "framer-motion";
import { Upload, Brain, MessageSquare } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Documents",
    desc: "Drop PDFs, DOCX, CSV, Markdown or notes. Up to 1000 files at once.",
  },
  {
    icon: Brain,
    title: "AI Indexes Knowledge",
    desc: "We parse, chunk and embed your data into a private vector store.",
  },
  {
    icon: MessageSquare,
    title: "Ask Questions Instantly",
    desc: "Chat naturally. Every answer comes with cited sources and page references.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 md:py-32 relative bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">How it works</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            From documents to answers in <span className="gradient-text">3 steps</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* connecting line */}
          <div className="hidden md:block absolute top-12 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          <div className="grid md:grid-cols-3 gap-8 md:gap-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative text-center"
                >
                  <div className="relative inline-flex">
                    <div className="absolute inset-0 gradient-primary blur-2xl opacity-30" />
                    <div className="relative h-24 w-24 rounded-3xl glass-strong shadow-elegant flex items-center justify-center mx-auto mb-6">
                      <Icon className="h-9 w-9 text-primary" strokeWidth={1.5} />
                      <span className="absolute -top-2 -right-2 h-7 w-7 rounded-full gradient-primary text-primary-foreground text-xs font-bold flex items-center justify-center shadow-glow">
                        {i + 1}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground max-w-xs mx-auto">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
