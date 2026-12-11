import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CHANNEL_BREAKDOWN, type ChannelItem } from "@/lib/dashboard-data";
import styles from "./ChannelBreakdown.module.scss";

const TONE_CLASS: Record<
  ChannelItem["tone"],
  { dot: string; fill: string }
> = {
  primary: { dot: styles.dotPrimary, fill: styles.fillPrimary },
  dark: { dot: styles.dotDark, fill: styles.fillDark },
  muted: { dot: styles.dotMuted, fill: styles.fillMuted },
  outline: { dot: styles.dotOutline, fill: styles.fillOutline },
};

export function ChannelBreakdown() {
  return (
    <Card id="channels" className="lg:col-span-5">
      <CardHeader>
        <CardTitle>Sales by channel</CardTitle>
        <CardDescription>Share of the ₹2,14,800 period total</CardDescription>
      </CardHeader>

      <CardContent>
        <div className={styles.list}>
          {CHANNEL_BREAKDOWN.map((channel) => {
            const tone = TONE_CLASS[channel.tone];
            return (
              <div key={channel.id} className={styles.row}>
                <div className={styles.rowTop}>
                  <div className={styles.labelGroup}>
                    <span
                      className={`${styles.dot} ${tone.dot}`}
                      aria-hidden="true"
                    />
                    <span className={styles.name}>{channel.name}</span>
                  </div>
                  <div className={styles.values}>
                    <span className={styles.amount}>
                      ₹{channel.amount.toLocaleString("en-IN")}
                    </span>
                    <span className={styles.share}>{channel.share}%</span>
                  </div>
                </div>

                <div className={styles.track} aria-hidden="true">
                  <div
                    className={`${styles.fill} ${tone.fill}`}
                    style={{ width: `${channel.share}%` }}
                  />
                </div>

                <span className={styles.meta}>{channel.orders} orders</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
