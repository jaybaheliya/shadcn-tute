"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RECENT_ORDERS, WORKSPACE } from "@/lib/dashboard-data";

export function DashboardHeader() {
  function handleExportCsv() {
    const header = [
      "Order ID",
      "Customer",
      "Email",
      "Item",
      "Status",
      "Date",
      "Amount (INR)",
    ];
    const rows = RECENT_ORDERS.map((order) => [
      order.id,
      order.customer,
      order.email,
      order.item,
      order.status,
      order.date,
      order.amount.toFixed(2),
    ]);
    const csv = [header, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "deccan-goods-orders-dec-2026.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <header
      id="overview"
      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Overview
        </h1>
        <p className="text-sm text-muted-foreground">
          {WORKSPACE.periodLabel} · static snapshot
        </p>
      </div>

      <div className="flex items-center gap-2">
        <span className="hidden rounded-lg border border-border bg-card px-2.5 py-1.5 font-mono text-xs text-muted-foreground sm:inline-flex">
          INR
        </span>
        <Button variant="outline" size="sm" onClick={handleExportCsv}>
          <Download />
          Export CSV
        </Button>
      </div>
    </header>
  );
}
