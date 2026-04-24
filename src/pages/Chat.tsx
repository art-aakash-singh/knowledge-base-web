import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Plus, Search, Settings, Sparkles, FileText, Send, Paperclip, Mic,
  PanelLeftClose, PanelLeft, ChevronDown, Copy, RefreshCw, ThumbsUp,
  ThumbsDown, BookOpen, X, Menu, Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: { name: string; page?: number; snippet: string }[];
};

const recentChats = [
  "Q3 financial analysis",
  "Contract risks summary",
  "Onboarding policy questions",
  "Research paper review",
  "Customer feedback themes",
];

const collections = ["Legal docs", "HR policies", "Engineering wiki", "Sales playbook"];

const suggestions = [
  { t: "Summarize", q: "Summarize the uploaded annual report" },
  { t: "Find risks", q: "What are the top 3 risks mentioned?" },
  { t: "Compare", q: "Compare contract A vs contract B" },
  { t: "Explain", q: "Explain chapter 4 in simple terms" },
];

function ChatPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = (text?: string) => {
    const content = (text ?? input).trim();
    if (!content) return;
    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const reply: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Based on your uploaded documents, here are the key findings:\n\n• Revenue grew **18% YoY** driven by enterprise contracts.\n• Three primary risks: market volatility, supply chain, and EU regulation.\n• Operating margin improved from 12% to 17%.\n\nLet me know if you want me to dive deeper into any of these.",
        sources: [
          { name: "annual_report_2024.pdf", page: 6, snippet: "Revenue for fiscal year 2024 reached $480M, an 18% increase..." },
          { name: "annual_report_2024.pdf", page: 14, snippet: "Material risks identified by the board include..." },
          { name: "q3_earnings.csv", snippet: "Operating margin Q3: 17.2% vs 12.1% prior year." },
        ],
      };
      setMessages((m) => [...m, reply]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="w-72 shrink-0 border-r border-border/60 bg-sidebar flex flex-col"
          >
            <div className="p-4 flex items-center justify-between">
              <Link to="/" className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
                  <Sparkles className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-bold tracking-tight">Art<span className="gradient-text"> knowledge base</span></span>
              </Link>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)} className="h-8 w-8">
                <PanelLeftClose className="h-4 w-4" />
              </Button>
            </div>

            <div className="px-3 pb-3">
              <Button onClick={() => setMessages([])} className="w-full rounded-xl gradient-primary text-primary-foreground border-0 shadow-glow hover:opacity-95">
                <Plus className="h-4 w-4 mr-2" /> New Chat
              </Button>
            </div>

            <div className="px-3 pb-3">
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  placeholder="Search chats..."
                  className="w-full h-9 pl-9 pr-3 rounded-xl bg-muted/50 border border-transparent focus:border-primary/30 focus:bg-background outline-none text-sm transition"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-2">
              <div className="px-2 py-2 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Recent</div>
              {recentChats.map((c, i) => (
                <button key={c} className={cn(
                  "w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-sidebar-accent transition-colors truncate",
                  i === 0 && "bg-sidebar-accent text-sidebar-accent-foreground"
                )}>
                  {c}
                </button>
              ))}

              <div className="px-2 py-2 mt-4 text-[10px] uppercase tracking-wider text-muted-foreground font-semibold flex items-center justify-between">
                Collections
                <Plus className="h-3 w-3" />
              </div>
              {collections.map((c) => (
                <button key={c} className="w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-sidebar-accent transition-colors flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-muted-foreground" />
                  {c}
                </button>
              ))}
            </div>

            <div className="p-3 border-t border-border/60 flex items-center gap-2">
              <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-semibold">SC</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">Sarah Chen</div>
                <div className="text-xs text-muted-foreground truncate">Pro plan</div>
              </div>
              <Link to="/settings"><Button variant="ghost" size="icon" className="h-8 w-8"><Settings className="h-4 w-4" /></Button></Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 border-b border-border/60 flex items-center px-4 gap-3 shrink-0">
          {!sidebarOpen && (
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)} className="h-8 w-8">
              <PanelLeft className="h-4 w-4" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">Acme Workspace</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <div className="hidden md:flex items-center gap-2 ml-4">
            <button className="text-xs px-3 py-1.5 rounded-lg bg-muted hover:bg-muted/70 transition flex items-center gap-1.5">
              <Sparkles className="h-3 w-3 text-primary" /> GPT-5 · RAG
              <ChevronDown className="h-3 w-3" />
            </button>
            <button className="text-xs px-3 py-1.5 rounded-lg border border-border hover:bg-muted transition">All sources</button>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => setSourcesOpen((o) => !o)} className="rounded-lg">
              <BookOpen className="h-4 w-4 mr-1.5" /> Sources
            </Button>
            <ThemeToggle />
            <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-semibold">SC</div>
          </div>
        </header>

        <div className="flex-1 flex min-h-0">
          {/* Chat area */}
          <div className="flex-1 flex flex-col min-w-0">
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin">
              {messages.length === 0 ? (
                <div className="h-full flex items-center justify-center px-6">
                  <div className="max-w-2xl w-full text-center">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex h-16 w-16 rounded-3xl gradient-primary items-center justify-center shadow-glow-strong mb-6">
                      <Sparkles className="h-7 w-7 text-primary-foreground" />
                    </motion.div>
                    <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-2">
                      Ask anything from your <span className="gradient-text">documents</span>
                    </h1>
                    <p className="text-muted-foreground mb-8">Try one of these to get started</p>
                    <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                      {suggestions.map((s, i) => (
                        <motion.button
                          key={s.q}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          onClick={() => send(s.q)}
                          className="text-left p-4 rounded-2xl border border-border/60 bg-card hover:border-primary/30 hover:shadow-elegant transition-all group"
                        >
                          <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">{s.t}</div>
                          <div className="text-sm">{s.q}</div>
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="max-w-3xl mx-auto w-full px-4 md:px-6 py-8 space-y-6">
                  {messages.map((m) => (
                    <MessageBubble key={m.id} message={m} />
                  ))}
                  {loading && (
                    <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                        <Sparkles className="h-4 w-4 text-primary-foreground" />
                      </div>
                      <div className="rounded-2xl rounded-tl-sm bg-muted px-4 py-3 flex gap-1.5 items-center">
                        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" />
                        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "200ms" }} />
                        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-pulse" style={{ animationDelay: "400ms" }} />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="px-4 md:px-6 pb-4 md:pb-6">
              <div className="max-w-3xl mx-auto">
                <div className="relative rounded-2xl border border-border/60 bg-card shadow-elegant focus-within:border-primary/40 focus-within:shadow-glow transition-all">
                  <textarea
                    rows={1}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        send();
                      }
                    }}
                    placeholder="Ask something about your files..."
                    className="w-full resize-none bg-transparent outline-none px-4 pt-4 pb-12 text-sm max-h-40"
                  />
                  <div className="absolute bottom-2 left-2 flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={() => toast("Attach a file from the upload page")}>
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                      <Mic className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="absolute bottom-2 right-2">
                    <Button
                      size="icon"
                      onClick={() => send()}
                      disabled={!input.trim()}
                      className="h-8 w-8 rounded-lg gradient-primary text-primary-foreground border-0 shadow-glow disabled:opacity-40 disabled:shadow-none"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-[11px] text-muted-foreground text-center mt-2">
                  Art knowledge base uses your documents only. Answers are grounded with citations.
                </p>
              </div>
            </div>
          </div>

          {/* Sources panel */}
          <AnimatePresence>
            {sourcesOpen && (
              <motion.aside
                initial={{ x: 320, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 320, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                className="w-80 shrink-0 border-l border-border/60 bg-sidebar flex flex-col"
              >
                <div className="h-14 px-4 flex items-center justify-between border-b border-border/60">
                  <div className="font-semibold text-sm flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-primary" /> Sources used
                  </div>
                  <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setSourcesOpen(false)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <div className="p-3 text-xs text-muted-foreground border-b border-border/60">
                  Confidence score: <span className="text-accent font-semibold">94%</span>
                </div>
                <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-2">
                  {[
                    { n: "annual_report_2024.pdf", p: 6, s: "Revenue for fiscal year 2024 reached $480M, an 18% increase year-over-year..." },
                    { n: "annual_report_2024.pdf", p: 14, s: "Material risks identified by the board include market volatility..." },
                    { n: "q3_earnings.csv", s: "Operating margin Q3: 17.2% vs 12.1% prior year." },
                  ].map((s, i) => (
                    <div key={i} className="rounded-xl border border-border/60 p-3 bg-card hover:border-primary/30 transition cursor-pointer">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="h-3.5 w-3.5 text-primary" />
                        <span className="text-xs font-medium truncate">{s.n}</span>
                        {s.p && <span className="text-[10px] text-muted-foreground ml-auto">p.{s.p}</span>}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-3">{s.s}</p>
                    </div>
                  ))}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("flex gap-3", isUser ? "justify-end" : "")}
    >
      {!isUser && (
        <div className="h-8 w-8 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-glow">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
      )}
      <div className={cn("max-w-[85%]", isUser ? "" : "flex-1")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
            isUser
              ? "rounded-tr-sm gradient-primary text-primary-foreground"
              : "rounded-tl-sm bg-muted text-foreground"
          )}
        >
          {message.content.split("**").map((part, i) =>
            i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>
          )}
        </div>

        {message.sources && (
          <div className="mt-3 space-y-1.5">
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Sources</div>
            <div className="flex flex-wrap gap-1.5">
              {message.sources.map((s, i) => (
                <button key={i} className="text-xs px-2.5 py-1 rounded-lg bg-card border border-border/60 hover:border-primary/40 hover:bg-muted/50 transition flex items-center gap-1.5 group">
                  <Quote className="h-3 w-3 text-primary" />
                  <span className="truncate max-w-[180px]">{s.name}</span>
                  {s.page && <span className="text-muted-foreground">· p.{s.page}</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {!isUser && (
          <div className="mt-2 flex gap-1 -ml-2">
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><Copy className="h-3.5 w-3.5" /></Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><RefreshCw className="h-3.5 w-3.5" /></Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><ThumbsUp className="h-3.5 w-3.5" /></Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><ThumbsDown className="h-3.5 w-3.5" /></Button>
          </div>
        )}
      </div>
      {isUser && (
        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-semibold shrink-0">SC</div>
      )}
    </motion.div>
  );
}

export default ChatPage;
