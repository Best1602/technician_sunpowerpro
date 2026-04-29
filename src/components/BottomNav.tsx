import { NavLink, useLocation } from "react-router-dom";
import { Home, Calendar, User, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/", label: "หน้าหลัก", icon: Home },
  { to: "/jobs", label: "คิวงาน", icon: Briefcase },
  { to: "/calendar", label: "ปฏิทิน", icon: Calendar },
  { to: "/profile", label: "โปรไฟล์", icon: User },
];

export const BottomNav = () => {
  const { pathname } = useLocation();
  return (
    <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-[480px] -translate-x-1/2 border-t border-border bg-card/95 backdrop-blur-xl">
      <div className="flex items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)] pt-2">
        {tabs.map(({ to, label, icon: Icon }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              className="group relative flex flex-1 flex-col items-center gap-1 py-2 transition-colors"
            >
              <div
                className={cn(
                  "relative flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300",
                  active
                    ? "bg-primary shadow-accent text-primary-foreground scale-110"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.5 : 2} />
              </div>
              <span
                className={cn(
                  "text-[10px] font-medium tracking-wide transition-colors",
                  active ? "text-primary" : "text-muted-foreground"
                )}
              >
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
