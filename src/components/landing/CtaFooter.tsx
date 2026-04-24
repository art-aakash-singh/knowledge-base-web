import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaFooter() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden p-10 md:p-20 text-center"
        >
          <div className="absolute inset-0 gradient-primary" />
          <div className="absolute inset-0 grid-pattern opacity-20" />
          <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-primary-foreground/10 blur-3xl animate-blob" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-primary-foreground/10 blur-3xl animate-blob" style={{ animationDelay: "3s" }} />

          <div className="relative text-primary-foreground">
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto leading-[1.1]">
              Turn your knowledge base into an AI assistant
            </h2>
            <p className="mt-5 text-lg md:text-xl text-primary-foreground/80 max-w-xl mx-auto">
              Free forever for 50 documents. Upgrade when your team needs more.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/upload">
                <Button size="lg" className="rounded-full bg-background text-foreground hover:bg-background/90 h-12 px-7 group">
                  Start Free
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="rounded-full h-12 px-7 bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                Book Demo
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-12">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-7 w-7 rounded-lg gradient-primary" />
              <span className="font-bold">Art<span className="gradient-text"> knowledge base</span></span>
            </div>
            <p className="text-sm text-muted-foreground">Chat with your documents. Powered by retrieval-augmented generation.</p>
          </div>
          {[
            { t: "Product", l: ["Features", "Pricing", "Changelog", "Roadmap"] },
            { t: "Company", l: ["About", "Blog", "Careers", "Contact"] },
            { t: "Legal", l: ["Privacy", "Terms", "Security", "GDPR"] },
          ].map((col) => (
            <div key={col.t}>
              <div className="font-semibold text-sm mb-3">{col.t}</div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {col.l.map((i) => (
                  <li key={i}><a href="#" className="hover:text-foreground transition-colors">{i}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-6 border-t border-border/60 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© 2025 Art knowledge base. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">Twitter</a>
            <a href="#" className="hover:text-foreground">GitHub</a>
            <a href="#" className="hover:text-foreground">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
