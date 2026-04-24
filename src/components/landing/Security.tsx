import { motion } from "framer-motion";
import { Lock, Shield, KeyRound, Building2 } from "lucide-react";

const items = [
  { icon: Lock, t: "Private Data", d: "Your files never train public models." },
  { icon: Shield, t: "Encrypted Uploads", d: "AES-256 at rest, TLS 1.3 in transit." },
  { icon: KeyRound, t: "Access Control", d: "Granular roles, SSO and audit logs." },
  { icon: Building2, t: "Enterprise Ready", d: "SOC 2, GDPR, HIPAA-aligned." },
];

export function Security() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-50 pointer-events-none" />
      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-3">Security</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Enterprise-grade <span className="gradient-text">privacy</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it, i) => {
            const Icon = it.icon;
            return (
              <motion.div
                key={it.t}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-3xl p-6 text-center hover-lift"
              >
                <div className="h-14 w-14 rounded-2xl gradient-primary mx-auto mb-4 flex items-center justify-center shadow-glow">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-1">{it.t}</h3>
                <p className="text-sm text-muted-foreground">{it.d}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
