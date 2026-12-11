"use client";

import { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DAILY_REVENUE, type DailyRevenuePoint } from "@/lib/dashboard-data";
import styles from "./RevenueChart.module.scss";

const MAX_REVENUE = 2400;

export function RevenueChart() {
  const [selected, setSelected] = useState<DailyRevenuePoint>(
    DAILY_REVENUE[DAILY_REVENUE.length - 1]
  );

  return (
    <Card className="lg:col-span-7">
      <CardHeader>
        <CardTitle>Daily revenue</CardTitle>
        <CardDescription>Gross sales over the last 10 days</CardDescription>
        <CardAction>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            Peak: $2,140
          </span>
        </CardAction>
      </CardHeader>

      <CardContent>
        <div className={styles.wrapper}>
          <div className={styles.readout}>
            <span>
              {selected.date}
              {selected.isToday ? " (Today)" : ""} · {selected.orders} orders
            </span>
            <span className={styles.readoutValue}>
              ${selected.revenue.toLocaleString("en-US")}
            </span>
          </div>

          <div className={styles.plotArea}>
            <div className={styles.gridLines} aria-hidden="true">
              <div className={styles.gridRow}>
                <span>$2.4k</span>
              </div>
              <div className={styles.gridRow}>
                <span>$1.2k</span>
              </div>
              <div className={styles.gridRow}>
                <span>$0</span>
              </div>
            </div>

            <div className={styles.bars}>
              {DAILY_REVENUE.map((point) => {
                const heightPct = Math.max(
                  8,
                  Math.round((point.revenue / MAX_REVENUE) * 100)
                );
                const isSelected = selected.date === point.date;

                return (
                  <button
                    key={point.date}
                    type="button"
                    className={styles.barCol}
                    onMouseEnter={() => setSelected(point)}
                    onFocus={() => setSelected(point)}
                    onClick={() => setSelected(point)}
                    aria-label={`${point.date}: $${point.revenue} across ${point.orders} orders`}
                  >
                    <span
                      className={`${styles.bar} ${
                        point.isToday
                          ? styles.barToday
                          : isSelected
                            ? styles.barSelected
                            : ""
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className={styles.xAxis} aria-hidden="true">
            {DAILY_REVENUE.map((point) => (
              <span
                key={point.date}
                className={`${styles.xLabel} ${
                  point.isToday ? styles.xLabelToday : ""
                }`}
              >
                {point.date.replace("Dec ", "D")}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
