import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sun, ShieldCheck, ArrowRight, FileCheck } from "lucide-react";
import { toast } from "sonner";

const Onboarding = () => {
  const navigate = useNavigate();
  const [pdpaAccepted, setPdpaAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConnect = () => {
    if (!pdpaAccepted) {
      toast.error("กรุณายอมรับนโยบายความเป็นส่วนตัว");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem("solar.linked", "1");
      localStorage.setItem("solar.pdpa", "1");
      toast.success("เชื่อมต่อ LINE สำเร็จ", { description: "ยินดีต้อนรับเข้าสู่ระบบ" });
      navigate("/", { replace: true });
      setLoading(false);
    }, 800);
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-gradient-hero text-primary-foreground">
      <div className="absolute inset-0 grid-pattern opacity-[0.07]" />
      <div className="absolute inset-0 glow-accent" />

      <div className="relative flex flex-1 flex-col px-6 pt-14">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-accent shadow-accent">
            <Sun className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <p className="font-display text-base font-bold tracking-tight">SolarOps</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-primary-foreground/60">Technician Portal</p>
          </div>
        </div>

        {/* Hero */}
        <div className="mt-16 animate-slide-up">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary-foreground/70">// onboarding</p>
          <h1 className="mt-3 font-display text-[34px] font-bold leading-[1.1] tracking-tight">
            เข้าสู่ระบบ<br />
            <span className="text-white/80">ด้วยบัญชี LINE</span>
          </h1>
          <p className="mt-4 max-w-[300px] text-sm leading-relaxed text-primary-foreground/70">
            ระบบจะเชื่อมบัญชี LINE ของคุณเพื่อรับงานที่แอดมินมอบหมายให้โดยอัตโนมัติ
          </p>
        </div>

        {/* PDPA Consent */}
        <div className="mt-10 animate-slide-up rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-4" style={{ animationDelay: "80ms" }}>
          <div className="flex items-start gap-3">
            <FileCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary-foreground/70" />
            <div className="flex-1">
              <p className="text-[13px] font-semibold">นโยบายความเป็นส่วนตัว (PDPA)</p>
              <p className="mt-1 text-[11px] leading-relaxed text-primary-foreground/60">
                เราจะเก็บชื่อ, รูปโปรไฟล์ LINE, และ LINE User ID ของคุณเพื่อใช้ในการแสดงผลและจัดสรรงาน
                ข้อมูลจะไม่ถูกแชร์กับบุคคลที่สามโดยไม่ได้รับอนุญาต
              </p>
              <a
                href="#"
                className="mt-1 inline-block text-[11px] font-medium text-white/80 underline underline-offset-2"
              >
                อ่านรายละเอียดนโยบายฉบับเต็ม →
              </a>
            </div>
          </div>

          <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 px-3 py-3">
            <input
              type="checkbox"
              checked={pdpaAccepted}
              onChange={(e) => setPdpaAccepted(e.target.checked)}
              className="h-5 w-5 rounded border-primary-foreground/30 bg-transparent accent-white"
            />
            <span className="text-[12px] font-medium">
              ฉันยอมรับนโยบายความเป็นส่วนตัวและยินยอมให้เก็บข้อมูล
            </span>
          </label>
        </div>

        {/* Connect button */}
        <div className="mt-6 animate-slide-up" style={{ animationDelay: "160ms" }}>
          <Button
            onClick={handleConnect}
            disabled={loading || !pdpaAccepted}
            className="group h-14 w-full bg-[#06C755] text-white hover:bg-[#05b04c] shadow-lg text-base font-semibold disabled:opacity-50"
          >
            {loading ? "กำลังเชื่อมต่อ..." : "เข้าสู่ระบบด้วย LINE"}
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Trust strip */}
        <div className="mt-auto grid grid-cols-2 gap-3 pb-10 pt-12">
          <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-3">
            <ShieldCheck className="h-4 w-4 text-primary-foreground/70" />
            <p className="mt-2 text-[11px] font-medium">เชื่อมครั้งเดียว</p>
            <p className="text-[10px] text-primary-foreground/50">ไม่ต้องล็อกอินซ้ำ</p>
          </div>
          <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-3">
            <FileCheck className="h-4 w-4 text-primary-foreground/70" />
            <p className="mt-2 text-[11px] font-medium">ปลอดภัย PDPA</p>
            <p className="text-[10px] text-primary-foreground/50">ข้อมูลถูกปกป้อง</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
