"use client";

import { Bell, Download } from "lucide-react";
import { NewOrderDialog } from "@/components/dashboard/NewOrderDialog";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  ACTIVITY_NOTICES,
  PERIOD_OPTIONS,
  type OrderRecord,
  type PeriodKey,
} from "@/lib/dashboard-data";

interface DashboardHeaderProps {
  period: PeriodKey;
  onPeriodChange: (period: PeriodKey) => void;
  orders: OrderRecord[];
  onCreateOrder: (order: Omit<OrderRecord, "id" | "date" | "initials">) => void;
}

export function DashboardHeader({
  period,
  onPeriodChange,
  orders,
  onCreateOrder,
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
    const rows = orders.map((order) => [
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

        <Popover>
          <PopoverTrigger
            render={
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Store activity notices"
                className="relative"
              />
            }
          >
            <Bell />
            <span
              className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-primary"
              aria-hidden="true"
            />
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80">
            <PopoverHeader>
              <PopoverTitle className="text-sm">Store notices</PopoverTitle>
              <PopoverDescription className="text-xs">
                Recent payouts and warehouse alerts
              </PopoverDescription>
            </PopoverHeader>
            <Separator />
            <div className="flex flex-col gap-3">
              {ACTIVITY_NOTICES.map((notice) => (
                <div key={notice.id} className="space-y-0.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-xs font-medium text-foreground">
                      {notice.title}
                    </p>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {notice.time}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {notice.detail}
                  </p>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button variant="outline" size="sm" onClick={handleExportCsv} />
            }
          >
            <Download />
            Export CSV
          </TooltipTrigger>
          <TooltipContent>Download current orders as CSV</TooltipContent>
        </Tooltip>

        <NewOrderDialog onCreateOrder={onCreateOrder} />
      </div>
    </header>
  );
}
