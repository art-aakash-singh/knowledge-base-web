import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Research, Northwind",
    quote: "Art knowledge base cut our literature review time from days to minutes. Citations make every answer trustworthy.",
    initials: "SC",
  },
  {
    name: "Marcus Patel",
    role: "Legal Counsel, Acme",
    quote: "We dropped four legacy tools. Our team finally has one source of truth — and it answers in plain English.",
    initials: "MP",
  },
  {
    name: "Elena Rossi",
    role: "Founder, Initech",
    quote: "Onboarding new engineers is 3× faster. The internal wiki literally talks back now.",
    initials: "ER",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Loved by teams</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            What people are <span className="gradient-text">saying</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-strong rounded-3xl p-7 hover-lift"
            >
              <div className="flex gap-0.5 mb-4 text-primary">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-foreground/90 mb-6 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-semibold">
                  {t.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
