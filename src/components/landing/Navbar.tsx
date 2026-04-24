import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const links = [
  { name: "Features", href: "/#features" },
  { name: "How it works", href: "/#how" },
  { name: "Use cases", href: "/#cases" },
  { name: "Pricing", href: "/pricing" },
  { name: "Docs", href: "/#docs" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hide global navbar inside app pages (chat / upload) — they have own chrome
  if (pathname.startsWith("/chat") || pathname.startsWith("/upload") || pathname.startsWith("/settings")) {
    return null;
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <div className="container">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all duration-300",
            scrolled ? "glass-strong shadow-soft" : "bg-transparent"
          )}
        >
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative h-8 w-8 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg tracking-tight">Art<span className="gradient-text"> knowledge base</span></span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/50 transition-colors"
              >
                {l.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link to="/login" className="hidden md:inline-flex">
              <Button variant="ghost" size="sm">Login</Button>
            </Link>
            <Link to="/upload">
              <Button size="sm" className="rounded-full shadow-glow gradient-primary text-primary-foreground border-0 hover:opacity-95">
                Start Free
              </Button>
            </Link>
            <button
              className="md:hidden p-2 rounded-lg hover:bg-muted"
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 glass-strong rounded-2xl p-3 flex flex-col gap-1"
          >
            {links.map((l) => (
              <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-muted text-sm">
                {l.name}
              </a>
            ))}
            <Link to="/login" onClick={() => setOpen(false)} className="px-3 py-2 rounded-lg hover:bg-muted text-sm">Login</Link>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
