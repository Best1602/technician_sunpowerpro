import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PLANTS, JobStatus } from "@/lib/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Search, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const FILTERS: { key: "all" | JobStatus; label: string }[] = [
  { key: "all", label: "ทั้งหมด" },
  { key: "pending", label: "รอเริ่ม" },
  { key: "in_progress", label: "กำลังทำ" },
  { key: "completed", label: "เสร็จแล้ว" },
];

const Jobs = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["key"]>("all");
  const [query, setQuery] = useState("");

  const filtered = PLANTS.filter((p) => {
    if (filter !== "all" && p.status !== filter) return false;
    if (query && !`${p.customerName} ${p.province} ${p.jobCode}`.toLowerCase().includes(query.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/95 px-5 pb-3 pt-12 backdrop-blur-xl">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">// my jobs</p>
            <h1 className="font-display text-2xl font-bold tracking-tight">คิวงานของฉัน</h1>
          </div>
        </div>

        {/* Search */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ค้นหาลูกค้า, จังหวัด, รหัสงาน..."
            className="h-11 rounded-xl border-border bg-card pl-10 text-sm"
          />
        </div>

        {/* Filters */}
        <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-hide -mx-1 px-1">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            const count = f.key === "all" ? PLANTS.length : PLANTS.filter((p) => p.status === f.key).length;
            return (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/20"
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0 font-mono text-[10px]",
                    active ? "bg-white/20 text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Job list */}
      <section className="space-y-3 px-5 py-5">
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center">
            <p className="text-sm text-muted-foreground">ไม่พบงานตามเงื่อนไข</p>
          </div>
        )}
        {filtered.map((p, i) => (
          <article
            key={p.id}
            style={{ animationDelay: `${i * 50}ms` }}
            onClick={() => navigate(`/jobs/${p.id}`)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-gradient-card shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card animate-slide-up"
          >
            <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-2">
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground">{p.jobCode}</span>
              <StatusBadge status={p.status} />
            </div>
            <div className="p-4">
              <h3 className="font-display text-[15px] font-semibold leading-tight text-foreground line-clamp-1">
                {p.customerName}
              </h3>
              <p className="mt-1 text-[12px] text-muted-foreground line-clamp-1">{p.address}</p>

              <div className="mt-3 flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {p.province}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {p.scheduledTime}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  {new Date(p.scheduledDate).toLocaleDateString("th-TH", { day: "2-digit", month: "short" })}
                </span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default Jobs;
