import { useNavigate } from "react-router-dom";
import { TECHNICIAN, PLANTS } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { LogOut, Briefcase, Award, ChevronRight, ShieldCheck, Phone, MessageCircle, FileCheck } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const navigate = useNavigate();
  const completed = PLANTS.filter((p) => p.status === "completed").length;
  const total = PLANTS.length;

  const unlink = () => {
    localStorage.removeItem("solar.linked");
    localStorage.removeItem("solar.pdpa");
    toast.success("เลิกเชื่อมต่อแล้ว");
    navigate("/onboarding", { replace: true });
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <header className="relative overflow-hidden bg-gradient-hero px-5 pb-16 pt-12 text-primary-foreground">
        <div className="absolute inset-0 grid-pattern opacity-[0.06]" />
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/5 blur-3xl" />
        <div className="relative">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/70">// profile</p>
          <h1 className="font-display text-2xl font-bold tracking-tight">โปรไฟล์</h1>
        </div>
      </header>

      {/* Identity card with LINE avatar */}
      <section className="-mt-10 px-5">
        <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
          <div className="flex items-center gap-4">
            <img
              src={TECHNICIAN.avatarUrl}
              alt="LINE Profile"
              className="h-16 w-16 rounded-2xl border-2 border-primary/10 bg-muted object-cover shadow-soft"
            />
            <div className="flex-1">
              <p className="font-display text-lg font-bold leading-tight">{TECHNICIAN.name}</p>
              <p className="text-[12px] text-muted-foreground">LINE: {TECHNICIAN.lineDisplayName}</p>
              <div className="mt-1.5 flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-success" />
                <span className="font-mono text-[10px] text-success">LINE LINKED</span>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-border pt-4">
            <Stat icon={<Briefcase className="h-3.5 w-3.5" />} label="งานทั้งหมด" value={`${total}`} />
            <Stat icon={<Award className="h-3.5 w-3.5" />} label="เสร็จแล้ว" value={`${completed}`} />
          </div>
        </div>
      </section>

      {/* Menu */}
      <section className="px-5 pt-5">
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <MenuItem icon={<Phone className="h-4 w-4" />} label="ติดต่อแอดมิน" sub="02-555-1212" />
          <MenuItem icon={<MessageCircle className="h-4 w-4" />} label="ส่งฟีดแบ็ก" sub="แจ้งบั๊ก / ขอฟีเจอร์" />
          <MenuItem icon={<FileCheck className="h-4 w-4" />} label="นโยบายความเป็นส่วนตัว (PDPA)" />
          <MenuItem icon={<ShieldCheck className="h-4 w-4" />} label="สถานะการยินยอม PDPA" sub="✓ ยินยอมแล้ว" />
        </div>
      </section>

      {/* Unlink */}
      <section className="px-5 pb-8 pt-5">
        <Button
          onClick={unlink}
          variant="outline"
          className="h-12 w-full gap-2 border-destructive/30 text-destructive hover:bg-destructive/5 hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          เลิกเชื่อมต่อ LINE
        </Button>
        <p className="mt-3 text-center font-mono text-[10px] text-muted-foreground">
          SolarOps v0.1 • UID {TECHNICIAN.lineId}
        </p>
      </section>
    </div>
  );
};

const Stat = ({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) => (
  <div className="text-center">
    <div className="flex items-center justify-center gap-1 text-muted-foreground">
      {icon}
      <span className="font-mono text-[9px] uppercase tracking-wider">{label}</span>
    </div>
    <p className="mt-1 font-display text-lg font-bold leading-none text-primary">{value}</p>
  </div>
);

const MenuItem = ({ icon, label, sub }: { icon: React.ReactNode; label: string; sub?: string }) => (
  <button className="flex w-full items-center gap-3 border-b border-border p-4 text-left transition-colors last:border-b-0 hover:bg-muted/40">
    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-foreground">{icon}</div>
    <div className="flex-1">
      <p className="text-[13px] font-medium">{label}</p>
      {sub && <p className="text-[11px] text-muted-foreground">{sub}</p>}
    </div>
    <ChevronRight className="h-4 w-4 text-muted-foreground" />
  </button>
);

export default Profile;
