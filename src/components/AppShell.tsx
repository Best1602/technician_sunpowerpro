import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

interface AppShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

export const AppShell = ({ children, hideNav }: AppShellProps) => {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative mx-auto min-h-screen w-full max-w-[480px] overflow-hidden bg-background shadow-elevated">
        <main className={hideNav ? "" : "pb-24"}>{children}</main>
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
};
