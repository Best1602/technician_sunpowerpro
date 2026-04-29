import { useNavigate } from "react-router-dom";
import { PLANTS, TECHNICIAN } from "@/lib/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Bell, ChevronRight, MapPin, CheckCircle2, Clock, Calendar as CalIcon } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const today = new Date().toISOString().slice(0, 10);
  const todayJobs = PLANTS.filter((p) => p.scheduledDate === today);
  const pendingCount = PLANTS.filter((p) => p.status === "pending" || p.status === "in_progress" || p.status === "installing").length;
  const completedThisMonth = PLANTS.filter((p) => p.status === "completed").length;

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return "สวัสดีตอนเช้า";
    if (h < 17) return "สวัสดีตอนบ่าย";
    return "สวัสดีตอนเย็น";
  })();

  return (
    <div className="animate-fade-in">
      {/* Hero header */}
      <header className="relative overflow-hidden bg-gradient-hero px-5 pb-8 pt-12 text-primary-foreground">
        <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-3xl" />

        <div className="relative flex items-start justify-between">
          <div className="flex items-center gap-3">
            <img
              src={TECHNICIAN.avatarUrl}
              alt="LINE Profile"
              className="h-12 w-12 rounded-full border-2 border-white/20 bg-white/10 object-cover"
            />
            <div>
              <p className="text-[11px] text-primary-foreground/60">{greeting}</p>
              <h1 className="font-display text-xl font-bold leading-tight">
                {TECHNICIAN.name.split(" ")[0]}
              </h1>
              <p className="mt-0.5 font-mono text-[10px] text-primary-foreground/50">LINE: {TECHNICIAN.lineDisplayName}</p>
            </div>
          </div>
          <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/15 bg-primary-foreground/10">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive animate-pulse-ring" />
          </button>
        </div>

        {/* Stat strip — job queue focused */}
        <div className="relative mt-8 grid grid-cols-3 gap-2">
          <Stat icon={<CalIcon className="h-3.5 w-3.5" />} label="วันนี้" value={`${todayJobs.length}`} unit="งาน" />
          <Stat icon={<Clock className="h-3.5 w-3.5" />} label="ค้างทำ" value={`${pendingCount}`} unit="งาน" />
          <Stat icon={<CheckCircle2 className="h-3.5 w-3.5" />} label="เสร็จแล้ว" value={`${completedThisMonth}`} unit="งาน" />
        </div>
      </header>

      {/* Today section */}
      <section className="px-5 pt-7">
        <div className="mb-3 flex items-baseline justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">// today</p>
            <h2 className="font-display text-lg font-semibold">งานวันนี้</h2>
          </div>
          <button onClick={() => navigate("/jobs")} className="text-xs font-medium text-primary hover:text-primary/80">
            ดูทั้งหมด <ChevronRight className="inline h-3 w-3" />
          </button>
        </div>

        {todayJobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground">ไม่มีงานในวันนี้ พักผ่อนได้เลย ☕</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todayJobs.map((p, i) => (
              <button
                key={p.id}
                onClick={() => navigate(`/jobs/${p.id}`)}
                style={{ animationDelay: `${i * 60}ms` }}
                className="group block w-full animate-slide-up overflow-hidden rounded-2xl border border-border bg-gradient-card text-left shadow-soft transition-all hover:shadow-card hover:-translate-y-0.5"
              >
                <div className="flex items-stretch">
                  {/* Time rail */}
                  <div className="flex w-16 flex-col items-center justify-center border-r border-border bg-muted/40 px-2 py-4">
                    <p className="font-display text-lg font-bold leading-none text-primary">
                      {p.scheduledTime.split(" - ")[0].split(":")[0]}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground mt-1">
                      :{p.scheduledTime.split(" - ")[0].split(":")[1]}
                    </p>
                    {p.priority === "urgent" && (
                      <span className="mt-2 rounded-sm bg-destructive px-1 py-0.5 text-[8px] font-bold tracking-wider text-destructive-foreground">
                        URGENT
                      </span>
                    )}
                  </div>

                  <div className="flex-1 p-4">
                    <div className="mb-1.5 flex items-start justify-between gap-2">
                      <p className="font-display text-[15px] font-semibold leading-tight text-foreground line-clamp-1">
                        {p.customerName}
                      </p>
                      <StatusBadge status={p.status} />
                    </div>
                    <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {p.province}
                      </span>
                      <span className="font-mono text-[10px]">
                        {p.scheduledTime}
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] text-muted-foreground line-clamp-1">{p.address}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Upcoming */}
      <section className="px-5 pb-8 pt-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">// upcoming</p>
        <h2 className="mb-3 font-display text-lg font-semibold">งานที่จะมาถึง</h2>
        <div className="space-y-2">
          {PLANTS.filter((p) => p.scheduledDate > today)
            .slice(0, 3)
            .map((p) => (
              <button
                key={p.id}
                onClick={() => navigate(`/jobs/${p.id}`)}
                className="flex w-full items-center justify-between rounded-xl border border-border bg-card p-3 text-left transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <p className="font-display text-sm font-bold leading-none">
                      {new Date(p.scheduledDate).getDate()}
                    </p>
                    <p className="font-mono text-[8px] uppercase mt-0.5">
                      {new Date(p.scheduledDate).toLocaleDateString("th-TH", { month: "short" })}
                    </p>
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold leading-tight line-clamp-1">{p.customerName}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {p.province} • {p.scheduledTime}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </button>
            ))}
        </div>
      </section>
    </div>
  );
};

const Stat = ({ icon, label, value, unit }: { icon: React.ReactNode; label: string; value: string; unit: string }) => (
  <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-3 backdrop-blur-sm">
    <div className="flex items-center gap-1 text-primary-foreground/60">
      {icon}
      <span className="font-mono text-[9px] uppercase tracking-wider">{label}</span>
    </div>
    <p className="mt-1.5 font-display text-xl font-bold leading-none">
      {value}
      <span className="ml-1 text-[10px] font-medium text-primary-foreground/50">{unit}</span>
    </p>
  </div>
);

export default Home;
