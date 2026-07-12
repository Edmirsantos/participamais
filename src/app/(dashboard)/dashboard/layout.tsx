import type { ReactNode } from "react";

import { DashboardHeader } from "@/components/shared/dashboard-header";
import { DashboardMobileNavigation, DashboardSidebar } from "@/components/shared/dashboard-navigation";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-background"><DashboardSidebar /><div className="lg:pl-64"><DashboardHeader /><main id="conteudo" className="min-h-[calc(100vh-4rem)] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">{children}</main></div><DashboardMobileNavigation /></div>;
}
