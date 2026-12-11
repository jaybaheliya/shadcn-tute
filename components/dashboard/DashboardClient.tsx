"use client";

import { useState } from "react";
import { ChannelBreakdown } from "@/components/dashboard/ChannelBreakdown";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KpiRow } from "@/components/dashboard/KpiRow";
import { OrdersTable } from "@/components/dashboard/OrdersTable";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TargetsCard } from "@/components/dashboard/TargetsCard";
import { TopProductsCarousel } from "@/components/dashboard/TopProductsCarousel";
import {
  RECENT_ORDERS,
  type OrderRecord,
  type PeriodKey,
} from "@/lib/dashboard-data";

function makeInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function DashboardClient() {
  const [period, setPeriod] = useState<PeriodKey>("10d");
  const [orders, setOrders] = useState<OrderRecord[]>(RECENT_ORDERS);

  function handleCreateOrder(
    input: Omit<OrderRecord, "id" | "date" | "initials">
  ) {
    const nextNumber = 4830 + (orders.length - RECENT_ORDERS.length);
    const created: OrderRecord = {
      ...input,
      id: `ORD-${nextNumber}`,
      initials: makeInitials(input.customer),
      date: "Dec 12, Just now",
    };
    setOrders((prev) => [created, ...prev]);
  }

  function handleRefundOrder(orderId: string) {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: "refunded" } : order
      )
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <DashboardHeader
        period={period}
        onPeriodChange={setPeriod}
        orders={orders}
        onCreateOrder={handleCreateOrder}
      />
      <KpiRow period={period} />

      <section
        aria-label="Revenue and channel breakdown"
        className="grid grid-cols-1 gap-4 lg:grid-cols-12"
      >
        <RevenueChart />
        <ChannelBreakdown />
      </section>

      <TopProductsCarousel />
      <TargetsCard />
      <OrdersTable orders={orders} onRefundOrder={handleRefundOrder} />
    </div>
  );
}
