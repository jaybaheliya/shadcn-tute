import { DashboardClient } from "@/components/dashboard/DashboardClient";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/40 lg:flex-row">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <DashboardClient />
      </main>
    </div>
  );
}
