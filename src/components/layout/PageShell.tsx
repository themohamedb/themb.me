import type { ReactNode } from "react";
import { DesktopNav } from "@/components/layout/DesktopNav";
import { Footer } from "@/components/layout/Footer";
import { FloatingMenu } from "@/components/layout/FloatingMenu";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <DesktopNav />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingMenu />
    </div>
  );
}
