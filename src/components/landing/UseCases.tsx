import { motion } from "framer-motion";
import { Scale, Microscope, GraduationCap, Users, Headphones, TrendingUp, Rocket, BookOpen } from "lucide-react";

const cases = [
  { icon: Scale, name: "Legal Teams", desc: "Search contracts and compliance docs in seconds." },
  { icon: Microscope, name: "Researchers", desc: "Synthesize papers and cite key findings." },
  { icon: GraduationCap, name: "Students", desc: "Turn lecture notes into a personal tutor." },
  { icon: Users, name: "HR Teams", desc: "Instant answers on policies and benefits." },
  { icon: Headphones, name: "Customer Support", desc: "Resolve tickets with cited answers." },
  { icon: TrendingUp, name: "Sales Teams", desc: "Pull product specs and case studies fast." },
  { icon: Rocket, name: "Founders", desc: "Make decisions backed by your own data." },
  { icon: BookOpen, name: "Internal Wiki AI", desc: "Replace your search with a smart assistant." },
];

export function UseCases() {
  return (
    <section id="cases" className="py-24 md:py-32">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Use Cases</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Built for <span className="gradient-text">every team</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From solo researchers to enterprise teams — turn your knowledge into intelligence.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cases.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-2xl p-6 border border-border/60 bg-card hover:border-primary/30 hover:shadow-elegant transition-all hover:-translate-y-1"
              >
                <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:gradient-primary group-hover:text-primary-foreground transition-all">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold mb-1">{c.name}</h3>
                <p className="text-sm text-muted-foreground">{c.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
