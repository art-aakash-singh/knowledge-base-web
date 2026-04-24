import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Free",
    price: { m: 0, y: 0 },
    desc: "Try Art knowledge base with personal files.",
    features: ["50 documents", "100 questions / month", "GPT-4o mini", "Community support"],
    cta: "Start free",
  },
  {
    name: "Pro",
    price: { m: 29, y: 24 },
    desc: "For power users and small teams.",
    features: ["10,000 documents", "Unlimited questions", "GPT-5 + Claude 4", "Priority support", "Citations & exports", "Team workspaces"],
    cta: "Start Pro trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: { m: null, y: null },
    desc: "Custom for organizations with scale.",
    features: ["Unlimited documents", "SSO & SCIM", "Dedicated infra", "On-prem option", "SOC 2 / HIPAA", "Custom SLA"],
    cta: "Contact sales",
  },
];

function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <main className="min-h-screen pt-32 pb-20">
      <div className="container max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Pricing</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            Simple plans, <span className="gradient-text">scale as you grow</span>
          </h1>
          <p className="mt-4 text-muted-foreground text-lg">Start free. Upgrade when your knowledge base grows.</p>

          <div className="inline-flex items-center mt-8 p-1 rounded-full bg-muted">
            <button
              onClick={() => setYearly(false)}
              className={cn("px-4 py-1.5 text-sm rounded-full transition", !yearly && "bg-background shadow-soft font-medium")}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn("px-4 py-1.5 text-sm rounded-full transition flex items-center gap-2", yearly && "bg-background shadow-soft font-medium")}
            >
              Yearly <span className="text-[10px] px-1.5 py-0.5 rounded bg-accent/15 text-accent">-20%</span>
            </button>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mt-14">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative rounded-3xl p-8 border transition-all",
                t.featured ? "border-primary/40 bg-card shadow-glow scale-105" : "border-border/60 bg-card/60 backdrop-blur hover:border-primary/30"
              )}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider gradient-primary text-primary-foreground shadow-glow">
                  Most popular
                </div>
              )}
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-display text-2xl font-bold">{t.name}</h3>
                {t.featured && <Sparkles className="h-4 w-4 text-primary" />}
              </div>
              <p className="text-sm text-muted-foreground mb-6">{t.desc}</p>
              <div className="mb-6">
                {t.price.m === null ? (
                  <div className="text-4xl font-bold tracking-tight">Custom</div>
                ) : (
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold tracking-tight">${yearly ? t.price.y : t.price.m}</span>
                    <span className="text-muted-foreground text-sm">/month</span>
                  </div>
                )}
              </div>
              <Link to={t.name === "Enterprise" ? "#" : "/upload"}>
                <Button
                  className={cn(
                    "w-full rounded-xl h-11 font-medium",
                    t.featured ? "gradient-primary text-primary-foreground border-0 shadow-glow hover:opacity-95" : ""
                  )}
                  variant={t.featured ? "default" : "outline"}
                >
                  {t.cta}
                </Button>
              </Link>
              <ul className="mt-7 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className="h-5 w-5 rounded-full bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default PricingPage;
