import { useNavigate, useParams } from "react-router-dom";
import { PLANTS, STATUS_META, JobStatus } from "@/lib/mockData";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, MapPin, Phone, Navigation, Camera,
  Play, CheckCircle2, Wrench, User2, Layers, Clock, AlertTriangle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const STATUS_FLOW: JobStatus[] = ["pending", "in_progress", "installing", "completed"];

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const plant = PLANTS.find((p) => p.id === id);
  const [status, setStatus] = useState<JobStatus>(plant?.status ?? "pending");

  if (!plant) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <p className="text-muted-foreground">ไม่พบงานนี้</p>
      </div>
    );
  }

  const advance = () => {
    const idx = STATUS_FLOW.indexOf(status);
    if (idx < STATUS_FLOW.length - 1) {
      const next = STATUS_FLOW[idx + 1];
      setStatus(next);
      toast.success("อัปเดตสถานะแล้ว", { description: STATUS_META[next].label });
    }
  };

  const navigateMaps = () => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${plant.lat},${plant.lng}`, "_blank");
  };

  const nextLabel: Record<JobStatus, string> = {
    pending: "เริ่มงาน",
    in_progress: "เริ่มติดตั้ง",
    installing: "ติดตั้งเสร็จสิ้น",
    completed: "งานเสร็จเรียบร้อย",
  };

  const nextIcon: Record<JobStatus, React.ReactNode> = {
    pending: <Play className="h-4 w-4" />,
    in_progress: <Wrench className="h-4 w-4" />,
    installing: <CheckCircle2 className="h-4 w-4" />,
    completed: <CheckCircle2 className="h-4 w-4" />,
  };

  return (
    <div className="animate-fade-in pb-32">
      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-hero px-5 pb-6 pt-12 text-primary-foreground">
        <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
        <div className="absolute -right-16 -top-10 h-48 w-48 rounded-full bg-white/5 blur-3xl" />

        <div className="relative">
          <button
            onClick={() => navigate(-1)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-primary-foreground/15 bg-primary-foreground/10"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="mt-5 flex items-center gap-2">
            <span className="font-mono text-[10px] tracking-wider text-primary-foreground/70">{plant.jobCode}</span>
            {plant.priority === "urgent" && (
              <span className="flex items-center gap-1 rounded-sm bg-destructive px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-destructive-foreground">
                <AlertTriangle className="h-2.5 w-2.5" /> URGENT
              </span>
            )}
          </div>
          <h1 className="mt-2 font-display text-2xl font-bold leading-tight">{plant.customerName}</h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-primary-foreground/70">
            <MapPin className="h-3.5 w-3.5" />
            {plant.address}, {plant.province}
          </p>

          <div className="mt-5">
            <StatusBadge status={status} className="bg-primary-foreground/15 text-primary-foreground border border-primary-foreground/20" />
          </div>
        </div>
      </header>

      {/* Specs grid */}
      <section className="-mt-4 px-5">
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-border bg-card p-3 shadow-card">
          <Spec icon={<Layers className="h-3.5 w-3.5 text-primary" />} label="แผง" value={`${plant.panelCount}`} unit="ชิ้น" />
          <Spec icon={<Clock className="h-3.5 w-3.5 text-info" />} label="เวลา" value={plant.scheduledTime.split(" - ")[0]} unit="" />
          <Spec icon={<MapPin className="h-3.5 w-3.5 text-muted-foreground" />} label="จังหวัด" value={plant.province.slice(0, 6)} unit="" />
        </div>
      </section>

      {/* Quick actions */}
      <section className="grid grid-cols-2 gap-2 px-5 pt-4">
        <Button onClick={navigateMaps} className="h-12 gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
          <Navigation className="h-4 w-4" /> นำทาง
        </Button>
        <Button variant="outline" className="h-12 gap-2 border-border" onClick={() => window.open(`tel:${plant.contactPhone}`)}>
          <Phone className="h-4 w-4" /> โทรหาลูกค้า
        </Button>
      </section>

      {/* Inverter / Contact */}
      <section className="space-y-3 px-5 pt-5">
        <InfoRow icon={<Wrench className="h-4 w-4 text-primary" />} label="อินเวอร์เตอร์" value={plant.inverterModel} />
        <InfoRow icon={<User2 className="h-4 w-4 text-primary" />} label={plant.contactName} value={plant.contactPhone} mono />
      </section>

      {plant.notes && (
        <section className="mx-5 mt-4 rounded-2xl border-l-4 border-warning bg-warning/10 p-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-warning">// site note</p>
          <p className="mt-1 text-[13px] leading-relaxed text-foreground">{plant.notes}</p>
        </section>
      )}

      {/* Documents */}
      <section className="px-5 pt-6">
        <div className="mb-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">// documents</p>
          <h2 className="font-display text-base font-semibold">เอกสารหน้างาน</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {plant.documents.map((d) => (
            <button
              key={d.id}
              className="group flex flex-col items-start rounded-2xl border border-border bg-gradient-card p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-2xl">{d.thumbnail}</div>
              <p className="mt-3 text-[12px] font-medium leading-tight line-clamp-2">{d.name}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{d.type}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Photo upload zone */}
      <section className="px-5 pt-6">
        <div className="mb-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">// proof of work</p>
          <h2 className="font-display text-base font-semibold">รูปถ่ายหน้างาน</h2>
        </div>
        <button
          onClick={() => toast.info("เปิดกล้อง", { description: "ฟังก์ชันเชื่อม LIFF Camera" })}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-card p-8 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <Camera className="h-5 w-5" />
          แตะเพื่อถ่ายรูปอัปโหลด
        </button>
      </section>

      {/* Sticky CTA */}
      <div className="fixed bottom-20 left-1/2 z-40 w-full max-w-[480px] -translate-x-1/2 px-5">
        <Button
          onClick={advance}
          disabled={status === "completed"}
          className="h-14 w-full gap-2 bg-gradient-accent text-primary-foreground hover:opacity-95 shadow-accent text-[15px] font-semibold disabled:opacity-60"
        >
          {nextIcon[status]}
          {nextLabel[status]}
        </Button>
      </div>
    </div>
  );
};

const Spec = ({ icon, label, value, unit }: { icon: React.ReactNode; label: string; value: string; unit: string }) => (
  <div className="rounded-xl bg-muted/40 p-2.5">
    <div className="flex items-center gap-1 text-muted-foreground">
      {icon}
      <span className="font-mono text-[9px] uppercase tracking-wider">{label}</span>
    </div>
    <p className="mt-1 font-display text-base font-bold leading-none text-foreground">
      {value}
      {unit && <span className="ml-1 text-[10px] font-medium text-muted-foreground">{unit}</span>}
    </p>
  </div>
);

const InfoRow = ({ icon, label, value, mono }: { icon: React.ReactNode; label: string; value: string; mono?: boolean }) => (
  <div className="flex items-center justify-between rounded-2xl border border-border bg-card p-3.5">
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted">{icon}</div>
      <div>
        <p className="text-[12px] font-medium text-foreground">{label}</p>
        <p className={`text-[11px] text-muted-foreground ${mono ? "font-mono" : ""}`}>{value}</p>
      </div>
    </div>
  </div>
);

export default JobDetail;
