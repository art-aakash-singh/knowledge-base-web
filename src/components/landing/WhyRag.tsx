import { motion } from "framer-motion";
import { Check, X, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const cards = [
  {
    title: "Normal AI",
    icon: X,
    tone: "muted",
    items: [
      { ok: false, t: "Can hallucinate facts" },
      { ok: false, t: "Doesn't know your files" },
      { ok: false, t: "Generic answers" },
      { ok: false, t: "No traceable sources" },
    ],
  },
  {
    title: "RAG AI",
    icon: Check,
    tone: "primary",
    featured: true,
    items: [
      { ok: true, t: "Grounded in your documents" },
      { ok: true, t: "Cites every source" },
      { ok: true, t: "Accurate, context-aware" },
      { ok: true, t: "Your data stays private" },
    ],
  },
  {
    title: "Business Value",
    icon: TrendingUp,
    tone: "accent",
    items: [
      { ok: true, t: "Faster decisions" },
      { ok: true, t: "Team knowledge assistant" },
      { ok: true, t: "Reduce search time by 80%" },
      { ok: true, t: "Onboard 3× faster" },
    ],
  },
];

export function WhyRag() {
  return (
    <section id="features" className="py-24 md:py-32 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Why RAG</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Why use RAG instead of <span className="gradient-text">normal AI?</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Generic chatbots guess. RAG retrieves answers from your actual documents — every claim traceable.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={cn(
                  "relative rounded-3xl p-8 border transition-all hover-lift",
                  card.featured
                    ? "border-primary/30 bg-card shadow-glow"
                    : "border-border/60 bg-card/60 backdrop-blur"
                )}
              >
                {card.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider gradient-primary text-primary-foreground">
                    Recommended
                  </div>
                )}
                <div
                  className={cn(
                    "h-12 w-12 rounded-2xl flex items-center justify-center mb-5",
                    card.tone === "muted" && "bg-muted text-muted-foreground",
                    card.tone === "primary" && "gradient-primary text-primary-foreground shadow-glow",
                    card.tone === "accent" && "bg-accent/10 text-accent"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-4">{card.title}</h3>
                <ul className="space-y-3">
                  {card.items.map((it) => (
                    <li key={it.t} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          "h-5 w-5 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                          it.ok ? "bg-accent/15 text-accent" : "bg-destructive/10 text-destructive"
                        )}
                      >
                        {it.ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                      </span>
                      <span className={cn(it.ok ? "text-foreground" : "text-muted-foreground")}>{it.t}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
