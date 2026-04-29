import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PLANTS } from "@/lib/mockData";
import { ChevronLeft, ChevronRight, MapPin, Clock, Navigation, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const DAYS = ["จ", "อ", "พ", "พฤ", "ศ", "ส", "อา"];

const fmtKey = (d: Date) => d.toISOString().slice(0, 10);

const Calendar = () => {
  const navigate = useNavigate();
  const [cursor, setCursor] = useState(new Date());
  const [selected, setSelected] = useState(new Date());

  const monthData = useMemo(() => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const offset = (first.getDay() + 6) % 7;
    const days: (Date | null)[] = [];
    for (let i = 0; i < offset; i++) days.push(null);
    for (let d = 1; d <= last.getDate(); d++) days.push(new Date(year, month, d));
    while (days.length % 7 !== 0) days.push(null);
    return days;
  }, [cursor]);

  const jobsByDate = useMemo(() => {
    const map = new Map<string, typeof PLANTS>();
    PLANTS.forEach((p) => {
      const arr = map.get(p.scheduledDate) ?? [];
      arr.push(p);
      map.set(p.scheduledDate, arr);
    });
    return map;
  }, []);

  const selectedJobs = jobsByDate.get(fmtKey(selected)) ?? [];
  const todayKey = fmtKey(new Date());

  const navigateMaps = (lat: number, lng: number) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, "_blank");
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <header className="bg-gradient-hero px-5 pb-5 pt-12 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
        <div className="relative">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/70">// schedule</p>
          <h1 className="font-display text-2xl font-bold tracking-tight">ปฏิทินงาน</h1>

          {/* Month nav */}
          <div className="mt-5 flex items-center justify-between">
            <button
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <p className="font-display text-base font-semibold">
              {cursor.toLocaleDateString("th-TH", { month: "long", year: "numeric" })}
            </p>
            <button
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Calendar grid */}
      <section className="px-4 pt-5">
        <div className="grid grid-cols-7 gap-1 pb-2">
          {DAYS.map((d) => (
            <div key={d} className="text-center font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {monthData.map((d, i) => {
            if (!d) return <div key={i} />;
            const key = fmtKey(d);
            const jobs = jobsByDate.get(key) ?? [];
            const isToday = key === todayKey;
            const isSelected = key === fmtKey(selected);
            const hasUrgent = jobs.some((j) => j.priority === "urgent");

            return (
              <button
                key={i}
                onClick={() => setSelected(d)}
                className={cn(
                  "relative aspect-square rounded-xl border text-center transition-all",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-card scale-[1.02]"
                    : isToday
                    ? "border-info bg-info/10 text-foreground"
                    : jobs.length > 0
                    ? "border-border bg-card hover:border-foreground/30"
                    : "border-transparent text-muted-foreground/60 hover:bg-muted/30"
                )}
              >
                <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-semibold">
                  {d.getDate()}
                </span>
                {jobs.length > 0 && (
                  <span className="absolute bottom-1 left-1/2 flex -translate-x-1/2 gap-0.5">
                    {jobs.slice(0, 3).map((j, idx) => (
                      <span
                        key={idx}
                        className={cn(
                          "h-1 w-1 rounded-full",
                          isSelected
                            ? "bg-white/70"
                            : hasUrgent && idx === 0
                            ? "bg-destructive"
                            : "bg-primary"
                        )}
                      />
                    ))}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected day detail */}
      <section className="mt-6 rounded-t-3xl border-t border-border bg-card px-5 pb-8 pt-5">
        <div className="flex items-baseline justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">// selected</p>
            <h2 className="font-display text-lg font-semibold">
              {selected.toLocaleDateString("th-TH", { weekday: "long", day: "numeric", month: "long" })}
            </h2>
          </div>
          <span className="rounded-full bg-muted px-3 py-1 font-mono text-[10px]">
            {selectedJobs.length} งาน
          </span>
        </div>

        <div className="mt-4 space-y-3">
          {selectedJobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border p-8 text-center">
              <p className="text-sm text-muted-foreground">วันนี้ว่าง ไม่มีงาน 🎉</p>
            </div>
          ) : (
            selectedJobs.map((p, i) => (
              <article
                key={p.id}
                style={{ animationDelay: `${i * 60}ms` }}
                className="animate-slide-up overflow-hidden rounded-2xl border border-border bg-gradient-card shadow-soft"
              >
                <div className="flex">
                  <div className="flex w-14 flex-col items-center justify-center border-r border-border bg-muted/40">
                    <p className="font-display text-base font-bold">
                      {p.scheduledTime.split(" - ")[0].split(":")[0]}
                    </p>
                    <p className="font-mono text-[9px] text-muted-foreground">
                      {p.scheduledTime.split(" - ")[0].split(":")[1]}
                    </p>
                  </div>
                  <div className="flex-1 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-[14px] font-semibold leading-tight line-clamp-1">
                        {p.customerName}
                      </p>
                      {p.priority === "urgent" && (
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-destructive" />
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {p.province}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {p.scheduledTime}
                      </span>
                    </div>
                    <div className="mt-2.5 flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => navigate(`/jobs/${p.id}`)}
                        className="h-8 flex-1 bg-primary text-primary-foreground hover:bg-primary/90 text-[11px]"
                      >
                        ดูรายละเอียด
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => navigateMaps(p.lat, p.lng)}
                        className="h-8 gap-1 border-border text-[11px]"
                      >
                        <Navigation className="h-3 w-3" /> นำทาง
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Calendar;
