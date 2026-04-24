import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Upload, FileText, FileSpreadsheet, FileType, FileCode, Trash2, RefreshCw,
  Edit3, Eye, Search, ArrowLeft, Check, Loader2, FileX, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type DocStatus = "uploading" | "parsing" | "chunking" | "embedding" | "ready" | "error";

type Doc = {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
  status: DocStatus;
  progress: number;
};

const initialDocs: Doc[] = [
  { id: "1", name: "annual_report_2024.pdf", size: 2_400_000, type: "pdf", uploadedAt: new Date(Date.now() - 86400000), status: "ready", progress: 100 },
  { id: "2", name: "onboarding_guide.docx", size: 540_000, type: "docx", uploadedAt: new Date(Date.now() - 172800000), status: "ready", progress: 100 },
  { id: "3", name: "q3_earnings.csv", size: 84_000, type: "csv", uploadedAt: new Date(Date.now() - 3600000), status: "ready", progress: 100 },
];

const fileIcon = (type: string) => {
  if (type.includes("pdf")) return FileType;
  if (type.includes("csv") || type.includes("xls")) return FileSpreadsheet;
  if (type.includes("md") || type.includes("code")) return FileCode;
  return FileText;
};

const formatSize = (b: number) => {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / 1024 / 1024).toFixed(1)} MB`;
};

const statusLabel: Record<DocStatus, string> = {
  uploading: "Uploading",
  parsing: "Parsing text",
  chunking: "Chunking data",
  embedding: "Embedding vectors",
  ready: "Ready to chat",
  error: "Error",
};

function UploadPage() {
  const [docs, setDocs] = useState<Doc[]>(initialDocs);
  const [dragging, setDragging] = useState(false);
  const [search, setSearch] = useState("");
  const [activeFile, setActiveFile] = useState<Doc | null>(null);

  const simulate = (doc: Doc) => {
    const stages: DocStatus[] = ["uploading", "parsing", "chunking", "embedding", "ready"];
    let i = 0;
    const tick = () => {
      const status = stages[i];
      const progress = ((i + 1) / stages.length) * 100;
      setDocs((d) => d.map((x) => (x.id === doc.id ? { ...x, status, progress } : x)));
      setActiveFile((af) => (af?.id === doc.id ? { ...af, status, progress } : af));
      if (i < stages.length - 1) {
        i++;
        setTimeout(tick, 700);
      } else {
        toast.success(`${doc.name} ready to chat`);
      }
    };
    tick();
  };

  const handleFiles = useCallback((files: FileList | File[]) => {
    const arr = Array.from(files);
    const newDocs: Doc[] = arr.map((f) => ({
      id: crypto.randomUUID(),
      name: f.name,
      size: f.size,
      type: f.name.split(".").pop() || "file",
      uploadedAt: new Date(),
      status: "uploading",
      progress: 5,
    }));
    setDocs((d) => [...newDocs, ...d]);
    if (newDocs[0]) setActiveFile(newDocs[0]);
    newDocs.forEach((doc, idx) => setTimeout(() => simulate(doc), idx * 200));
  }, []);

  const filtered = docs.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="h-14 border-b border-border/60 flex items-center px-4 sticky top-0 bg-background/80 backdrop-blur-xl z-10">
        <Link to="/" className="flex items-center gap-2 mr-4">
          <Button variant="ghost" size="icon" className="h-8 w-8"><ArrowLeft className="h-4 w-4" /></Button>
        </Link>
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-bold tracking-tight">Art<span className="gradient-text"> knowledge base</span></span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link to="/chat"><Button size="sm" className="rounded-lg gradient-primary text-primary-foreground border-0 shadow-glow hover:opacity-95">Open Chat</Button></Link>
        </div>
      </header>

      <main className="container py-10 max-w-5xl">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Build your <span className="gradient-text">knowledge base</span></h1>
          <p className="text-muted-foreground mt-2">Upload files and let AI learn your data. Supports PDF, DOCX, TXT, CSV and Markdown.</p>
        </motion.div>

        {/* Dropzone */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
          }}
          className={cn(
            "mt-8 relative rounded-3xl border-2 border-dashed p-10 md:p-16 text-center transition-all",
            dragging ? "border-primary bg-primary/5 shadow-glow" : "border-border/80 bg-card/50 hover:border-primary/40 hover:bg-card"
          )}
        >
          {dragging && (
            <motion.div
              className="absolute inset-0 rounded-3xl border-2 border-primary"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
          <div className="mx-auto h-16 w-16 rounded-2xl gradient-primary flex items-center justify-center shadow-glow mb-4">
            <Upload className="h-7 w-7 text-primary-foreground" />
          </div>
          <h3 className="font-display text-xl font-semibold">Drop files here, or click to browse</h3>
          <p className="text-sm text-muted-foreground mt-1">Up to 100MB per file · PDF · DOCX · TXT · CSV · MD</p>
          <label className="inline-block mt-5">
            <input
              type="file"
              multiple
              accept=".pdf,.docx,.txt,.csv,.md"
              className="hidden"
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
            <span className="cursor-pointer inline-flex items-center h-10 px-5 rounded-full gradient-primary text-primary-foreground text-sm font-medium shadow-glow hover:opacity-95 transition">
              Choose files
            </span>
          </label>
        </motion.div>

        {/* Active processing pipeline */}
        <AnimatePresence>
          {activeFile && activeFile.status !== "ready" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 rounded-2xl border border-border/60 bg-card p-5"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Loader2 className="h-5 w-5 animate-spin" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{activeFile.name}</div>
                  <div className="text-xs text-muted-foreground">{statusLabel[activeFile.status]}</div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {(["parsing", "chunking", "embedding", "ready"] as DocStatus[]).map((s, i) => {
                  const order = ["uploading", "parsing", "chunking", "embedding", "ready"];
                  const done = order.indexOf(activeFile.status) >= order.indexOf(s);
                  return (
                    <div key={s} className="space-y-1.5">
                      <div className={cn("h-1.5 rounded-full transition-all", done ? "gradient-primary" : "bg-muted")} />
                      <div className={cn("text-[11px]", done ? "text-foreground font-medium" : "text-muted-foreground")}>
                        {i + 1}. {statusLabel[s]}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Documents table */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4 gap-4">
            <h2 className="font-display text-xl font-semibold">Your documents</h2>
            <div className="relative w-full max-w-xs">
              <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search files..."
                className="w-full h-9 pl-9 pr-3 rounded-xl bg-muted/50 border border-transparent focus:border-primary/30 focus:bg-background outline-none text-sm transition"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-border p-16 text-center">
              <div className="mx-auto h-14 w-14 rounded-2xl bg-muted flex items-center justify-center mb-3 text-muted-foreground">
                <FileX className="h-6 w-6" />
              </div>
              <h3 className="font-semibold mb-1">No documents yet</h3>
              <p className="text-sm text-muted-foreground">Upload files above to start chatting.</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
              <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 border-b border-border/60 text-[11px] uppercase tracking-wider text-muted-foreground font-semibold bg-muted/30">
                <div className="col-span-5">Name</div>
                <div className="col-span-2">Size</div>
                <div className="col-span-2">Uploaded</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-1 text-right">Actions</div>
              </div>
              {filtered.map((d) => {
                const Icon = fileIcon(d.type);
                return (
                  <div key={d.id} className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-border/60 last:border-0 items-center hover:bg-muted/30 transition">
                    <div className="col-span-12 md:col-span-5 flex items-center gap-3 min-w-0">
                      <div className="h-9 w-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-sm truncate">{d.name}</div>
                        <div className="text-xs text-muted-foreground uppercase">{d.type}</div>
                      </div>
                    </div>
                    <div className="col-span-4 md:col-span-2 text-sm text-muted-foreground">{formatSize(d.size)}</div>
                    <div className="col-span-4 md:col-span-2 text-sm text-muted-foreground">
                      {d.uploadedAt.toLocaleDateString()}
                    </div>
                    <div className="col-span-4 md:col-span-2">
                      {d.status === "ready" ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-md">
                          <Check className="h-3 w-3" /> Ready
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-md">
                          <Loader2 className="h-3 w-3 animate-spin" /> {statusLabel[d.status]}
                        </span>
                      )}
                    </div>
                    <div className="col-span-12 md:col-span-1 flex items-center md:justify-end gap-0.5">
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><Eye className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><Edit3 className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-foreground"><RefreshCw className="h-3.5 w-3.5" /></Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-muted-foreground hover:text-destructive"
                        onClick={() => { setDocs((x) => x.filter((y) => y.id !== d.id)); toast(`${d.name} deleted`); }}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default UploadPage;
