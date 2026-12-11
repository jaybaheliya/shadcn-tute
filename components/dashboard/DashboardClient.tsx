"use client";

import { useState } from "react";
import { ChannelBreakdown } from "@/components/dashboard/ChannelBreakdown";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KpiRow } from "@/components/dashboard/KpiRow";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TargetsCard } from "@/components/dashboard/TargetsCard";
import type { PeriodKey } from "@/lib/dashboard-data";

export function DashboardClient() {
  const [period, setPeriod] = useState<PeriodKey>("10d");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <DashboardHeader period={period} onPeriodChange={setPeriod} />
      <KpiRow period={period} />

      <section
        aria-label="Revenue and channel breakdown"
        className="grid grid-cols-1 gap-4 lg:grid-cols-12"
      >
        <RevenueChart />
        <ChannelBreakdown />
      </section>

      <TargetsCard />
      <OrdersTable />
    </div>
  );
}
