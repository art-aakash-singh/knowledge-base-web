import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, User, Bell, Shield, CreditCard, Users, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { useState } from "react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", icon: User, label: "Profile" },
  { id: "team", icon: Users, label: "Team workspace" },
  { id: "notifications", icon: Bell, label: "Notifications" },
  { id: "security", icon: Shield, label: "Security" },
  { id: "api", icon: Key, label: "API keys" },
  { id: "billing", icon: CreditCard, label: "Billing" },
];

function SettingsPage() {
  const [active, setActive] = useState("profile");

  return (
    <div className="min-h-screen bg-background">
      <header className="h-14 border-b border-border/60 flex items-center px-4 sticky top-0 bg-background/80 backdrop-blur-xl z-10">
        <Link to="/chat"><Button variant="ghost" size="icon" className="h-8 w-8 mr-3"><ArrowLeft className="h-4 w-4" /></Button></Link>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl gradient-primary flex items-center justify-center"><Sparkles className="h-4 w-4 text-primary-foreground" /></div>
          <span className="font-bold tracking-tight">Settings</span>
        </div>
        <div className="ml-auto"><ThemeToggle /></div>
      </header>

      <main className="container max-w-6xl py-10">
        <div className="grid md:grid-cols-[220px_1fr] gap-8">
          <aside className="space-y-1">
            {tabs.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActive(t.id)}
                  className={cn(
                    "w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition",
                    active === t.id ? "bg-primary/10 text-primary font-medium" : "hover:bg-muted text-muted-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" /> {t.label}
                </button>
              );
            })}
          </aside>

          <motion.section
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {active === "profile" && (
              <Card title="Profile" desc="Manage how others see you.">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-16 w-16 rounded-2xl gradient-primary text-primary-foreground flex items-center justify-center text-xl font-semibold shadow-glow">SC</div>
                  <Button variant="outline" className="rounded-xl">Change avatar</Button>
                </div>
                <Field label="Full name" value="Sarah Chen" />
                <Field label="Email" value="sarah@acme.com" />
                <Field label="Company" value="Acme Corp" />
                <Button className="rounded-xl gradient-primary text-primary-foreground border-0 shadow-glow mt-4">Save changes</Button>
              </Card>
            )}
            {active === "team" && (
              <Card title="Team workspace" desc="Invite teammates to collaborate on shared knowledge bases.">
                <div className="rounded-2xl border border-border/60 divide-y divide-border/60">
                  {[
                    { n: "Sarah Chen", e: "sarah@acme.com", r: "Owner" },
                    { n: "Marcus Patel", e: "marcus@acme.com", r: "Admin" },
                    { n: "Elena Rossi", e: "elena@acme.com", r: "Member" },
                  ].map((m) => (
                    <div key={m.e} className="flex items-center gap-3 p-4">
                      <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center text-xs font-semibold">{m.n.split(" ").map(s => s[0]).join("")}</div>
                      <div className="flex-1">
                        <div className="text-sm font-medium">{m.n}</div>
                        <div className="text-xs text-muted-foreground">{m.e}</div>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-md bg-muted">{m.r}</span>
                    </div>
                  ))}
                </div>
                <Button className="rounded-xl mt-4 gradient-primary text-primary-foreground border-0 shadow-glow">Invite member</Button>
              </Card>
            )}
            {active === "notifications" && (
              <Card title="Notifications" desc="Choose what you want to be notified about.">
                {["New chat replies", "Document indexed", "Weekly digest", "Product updates"].map((n) => (
                  <div key={n} className="flex items-center justify-between py-3 border-b border-border/60 last:border-0">
                    <span className="text-sm">{n}</span>
                    <Toggle defaultOn />
                  </div>
                ))}
              </Card>
            )}
            {active === "security" && (
              <Card title="Security" desc="Protect your account.">
                <Field label="Current password" value="" type="password" placeholder="••••••••" />
                <Field label="New password" value="" type="password" placeholder="••••••••" />
                <div className="flex items-center justify-between py-3 mt-2 border-t border-border/60">
                  <div>
                    <div className="text-sm font-medium">Two-factor authentication</div>
                    <div className="text-xs text-muted-foreground">Adds an extra layer of security to your account.</div>
                  </div>
                  <Toggle />
                </div>
              </Card>
            )}
            {active === "api" && (
              <Card title="API keys" desc="Use the Art knowledge base API in your apps.">
                <div className="rounded-xl bg-muted/40 border border-border/60 p-4 font-mono text-xs">
                  sk-art-•••••••••••••••••••••••••••••• <span className="ml-2 text-muted-foreground">created 2 days ago</span>
                </div>
                <Button className="rounded-xl mt-4 gradient-primary text-primary-foreground border-0 shadow-glow">Create new key</Button>
              </Card>
            )}
            {active === "billing" && (
              <Card title="Billing" desc="Manage your subscription and invoices.">
                <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-display font-semibold text-lg">Pro plan</div>
                    <span className="text-xs px-2 py-1 rounded-md bg-accent/15 text-accent">Active</span>
                  </div>
                  <div className="text-sm text-muted-foreground">$29/month · Renews on Nov 1, 2025</div>
                </div>
                <Button variant="outline" className="rounded-xl mr-2">Update payment</Button>
                <Button variant="ghost" className="rounded-xl text-muted-foreground">Cancel subscription</Button>
              </Card>
            )}
          </motion.section>
        </div>
      </main>
    </div>
  );
}

function Card({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 md:p-8">
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="text-sm text-muted-foreground mt-1 mb-6">{desc}</p>
      {children}
    </div>
  );
}

function Field({ label, value, type = "text", placeholder }: { label: string; value?: string; type?: string; placeholder?: string }) {
  return (
    <div className="mb-4">
      <label className="block text-xs font-medium text-muted-foreground mb-1.5">{label}</label>
      <input
        defaultValue={value}
        type={type}
        placeholder={placeholder}
        className="w-full h-11 px-3 rounded-xl bg-background border border-border focus:border-primary/40 outline-none text-sm transition"
      />
    </div>
  );
}

function Toggle({ defaultOn = false }: { defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn((o) => !o)}
      className={cn("h-6 w-11 rounded-full p-0.5 transition", on ? "gradient-primary" : "bg-muted")}
    >
      <span className={cn("block h-5 w-5 rounded-full bg-background shadow transition-transform", on && "translate-x-5")} />
    </button>
  );
}

export default SettingsPage;
