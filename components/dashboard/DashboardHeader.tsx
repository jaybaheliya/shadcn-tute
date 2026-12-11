"use client";

import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  PERIOD_OPTIONS,
  RECENT_ORDERS,
  type PeriodKey,
} from "@/lib/dashboard-data";

interface DashboardHeaderProps {
  period: PeriodKey;
  onPeriodChange: (period: PeriodKey) => void;
}

export function DashboardHeader({
  period,
  onPeriodChange,
}: DashboardHeaderProps) {
  const activeOption =
    PERIOD_OPTIONS.find((opt) => opt.value === period) ?? PERIOD_OPTIONS[0];

  function handleExportCsv() {
    const header = [
      "Order ID",
      "Customer",
      "Email",
      "City",
      "Payment",
      "Item",
      "Status",
      "Date",
      "Amount (INR)",
    ];
    const rows = RECENT_ORDERS.map((order) => [
      order.id,
      order.customer,
      order.email,
      order.city,
      order.paymentMethod,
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
          {activeOption.range} · static snapshot
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Select
          value={period}
          onValueChange={(value) => {
            if (value === "10d" || value === "30d") {
              onPeriodChange(value);
            }
          }}
        >
          <SelectTrigger size="sm" aria-label="Select date range">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end">
            {PERIOD_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <span className="hidden rounded-lg border border-border bg-card px-2.5 py-1 font-mono text-xs text-muted-foreground sm:inline-flex">
          INR
        </span>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button variant="outline" size="sm" onClick={handleExportCsv} />
            }
          >
            <Download />
            Export CSV
          </TooltipTrigger>
          <TooltipContent>Download recent orders as CSV</TooltipContent>
        </Tooltip>
      </div>
    </header>
  );
}
