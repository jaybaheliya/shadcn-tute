import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { TARGET_PROGRESS } from "@/lib/dashboard-data";

export function TargetsCard() {
  return (
    <Card id="targets" size="sm">
      <CardHeader>
        <CardTitle>Operations &amp; targets</CardTitle>
        <CardDescription>Monthly pacing and dispatch health</CardDescription>
        <CardAction>
          <Badge variant="outline">On track</Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {TARGET_PROGRESS.map((item) => (
          <Progress key={item.id} value={item.value} className="gap-2">
            <ProgressLabel className="text-xs font-medium text-foreground">
              {item.label}
            </ProgressLabel>
            <ProgressValue className="font-mono text-xs">
              {() => item.currentLabel}
            </ProgressValue>
          </Progress>
        ))}
      </CardContent>
    </Card>
  );
}
