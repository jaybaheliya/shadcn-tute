"use client";

import { Info } from "lucide-react";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { KPI_BY_PERIOD, type PeriodKey } from "@/lib/dashboard-data";

interface KpiRowProps {
  period: PeriodKey;
}

export function KpiRow({ period }: KpiRowProps) {
  const metrics = KPI_BY_PERIOD[period];

  return (
    <section
      aria-label="Key metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {metrics.map((metric) => (
        <Card key={metric.id} size="sm" className="gap-1.5">
          <CardHeader className="pb-0">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              {metric.label}
            </CardTitle>
            <CardAction>
              <Tooltip>
                <TooltipTrigger
                  aria-label={`About ${metric.label}`}
                  className="text-muted-foreground/70 transition-colors hover:text-foreground"
                >
                  <Info className="size-3.5" />
                </TooltipTrigger>
                <TooltipContent>{metric.tooltip}</TooltipContent>
              </Tooltip>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-1">
            <div className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
              {metric.value}
            </div>
            <p className="text-xs text-muted-foreground">{metric.note}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
