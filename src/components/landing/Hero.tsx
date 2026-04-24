import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play, FileText, Sparkles, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute inset-0 gradient-mesh pointer-events-none" />
      <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-blob pointer-events-none" />
      <div className="absolute top-40 -right-20 w-96 h-96 rounded-full bg-secondary/20 blur-3xl animate-blob pointer-events-none" style={{ animationDelay: "3s" }} />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-accent/10 blur-3xl animate-blob pointer-events-none" style={{ animationDelay: "6s" }} />

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              New · GPT-5 powered retrieval engine
            </motion.div>

            <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.05]">
              Chat with your{" "}
              <span className="gradient-text">documents</span> using AI
            </h1>

            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Upload PDFs, notes, manuals or your entire knowledge base — get instant, accurate answers with citations powered by RAG.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link to="/upload">
                <Button size="lg" className="rounded-full gradient-primary text-primary-foreground border-0 hover:opacity-95 shadow-glow-strong group h-12 px-6">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="rounded-full h-12 px-6 border-border/60 backdrop-blur">
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />No credit card</div>
              <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />SOC 2 compliant</div>
              <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" />GDPR ready</div>
            </div>
          </motion.div>

          {/* Right — Dashboard mock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 gradient-primary opacity-20 blur-3xl rounded-3xl" />
            <div className="relative glass-strong rounded-3xl p-3 shadow-premium">
              <div className="rounded-2xl bg-card overflow-hidden border border-border/60">
                {/* Top bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border/60 bg-muted/30">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                  </div>
                  <div className="flex-1 text-center text-xs text-muted-foreground">artknowledgebase.app/chat</div>
                </div>

                <div className="grid grid-cols-12 min-h-[420px]">
                  {/* Sidebar */}
                  <div className="col-span-4 border-r border-border/60 p-3 space-y-2 bg-muted/20">
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground px-2">Documents</div>
                    {[
                      { n: "Annual report 2024.pdf", c: "text-primary" },
                      { n: "Onboarding guide.docx", c: "text-secondary" },
                      { n: "Q3 earnings.csv", c: "text-accent" },
                    ].map((d) => (
                      <div key={d.n} className="flex items-center gap-2 p-2 rounded-lg hover:bg-background/60 text-xs">
                        <FileText className={`h-3.5 w-3.5 ${d.c}`} />
                        <span className="truncate">{d.n}</span>
                      </div>
                    ))}
                  </div>

                  {/* Chat */}
                  <div className="col-span-8 p-4 space-y-3">
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary text-primary-foreground text-xs p-3">
                        Summarize the key risks in the annual report.
                      </div>
                    </div>
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="flex gap-2"
                    >
                      <div className="h-7 w-7 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                        <Sparkles className="h-3.5 w-3.5 text-primary-foreground" />
                      </div>
                      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-muted text-xs p-3 space-y-2">
                        <p>The report highlights three main risks: <span className="font-medium">market volatility</span>, supply chain disruption, and regulatory changes in the EU.</p>
                        <div className="flex gap-1.5 flex-wrap pt-1">
                          <span className="px-2 py-0.5 rounded-md bg-background/60 border border-border/60 flex items-center gap-1">
                            <Quote className="h-2.5 w-2.5" /> annual_report.pdf · p.6
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-background/60 border border-border/60 flex items-center gap-1">
                            <Quote className="h-2.5 w-2.5" /> earnings.csv
                          </span>
                        </div>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1 }}
                      className="flex gap-1 pl-9"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" />
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "200ms" }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "400ms" }} />
                    </motion.div>
                  </div>
                </div>

                {/* Composer */}
                <div className="border-t border-border/60 p-3">
                  <div className="rounded-xl border border-border/60 bg-background/60 px-3 py-2 text-xs text-muted-foreground flex items-center justify-between">
                    Ask something about your files...
                    <span className="h-6 w-6 rounded-md gradient-primary flex items-center justify-center">
                      <ArrowRight className="h-3 w-3 text-primary-foreground" />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -left-4 top-20 glass-strong rounded-xl px-3 py-2 shadow-elegant text-xs flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-accent" /> 0 hallucinations
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -right-4 bottom-24 glass-strong rounded-xl px-3 py-2 shadow-elegant text-xs flex items-center gap-2"
            >
              <Sparkles className="h-3 w-3 text-primary" /> Cited answers
            </motion.div>
          </motion.div>
        </div>

        {/* Trusted by */}
        <div className="mt-20 text-center">
          <p className="text-xs uppercase tracking-widest text-muted-foreground mb-6">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-60">
            {["Acme Corp", "Lumina", "Northwind", "Globex", "Initech", "Hooli"].map((n) => (
              <span key={n} className="text-lg font-semibold tracking-tight">{n}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
