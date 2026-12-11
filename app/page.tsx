import { ChannelBreakdown } from "@/components/dashboard/ChannelBreakdown";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KpiRow } from "@/components/dashboard/KpiRow";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/40 lg:flex-row">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
          <DashboardHeader />
          <KpiRow />

          <section
            aria-label="Revenue and channel breakdown"
            className="grid grid-cols-1 gap-4 lg:grid-cols-12"
          >
            <RevenueChart />
            <ChannelBreakdown />
          </section>

          <OrdersTable />
        </div>
      </main>
    </div>
  );
}
