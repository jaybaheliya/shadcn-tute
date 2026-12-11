import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KPI_METRICS } from "@/lib/dashboard-data";

export function KpiRow() {
  return (
    <section
      aria-label="Key metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {KPI_METRICS.map((metric) => (
        <Card key={metric.id} size="sm" className="gap-1.5">
          <CardHeader className="pb-0">
            <CardTitle className="text-xs font-medium text-muted-foreground">
              {metric.label}
            </CardTitle>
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
