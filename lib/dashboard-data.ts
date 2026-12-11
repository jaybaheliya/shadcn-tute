export type OrderStatus = "paid" | "pending" | "refunded";

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  note: string;
  trend?: "up" | "down" | "neutral";
}

export interface DailyRevenuePoint {
  date: string;
  shortDay: string;
  revenue: number;
  orders: number;
  isToday?: boolean;
}

export interface ChannelItem {
  id: string;
  name: string;
  amount: number;
  share: number;
  orders: number;
  tone: "primary" | "dark" | "muted" | "outline";
}

export interface OrderRecord {
  id: string;
  customer: string;
  email: string;
  item: string;
  status: OrderStatus;
  date: string;
  amount: number;
}

export const WORKSPACE = {
  name: "Kestrel Goods",
  periodLabel: "Dec 2 – Dec 11, 2026",
  environment: "Live",
};

export const KPI_METRICS: KpiMetric[] = [
  {
    id: "revenue",
    label: "Gross revenue",
    value: "$14,820",
    note: "+9.4% vs prior 10 days",
    trend: "up",
  },
  {
    id: "orders",
    label: "Orders",
    value: "184",
    note: "171 paid · 9 pending",
    trend: "neutral",
  },
  {
    id: "aov",
    label: "Average order",
    value: "$80.54",
    note: "+$3.10 vs prior 10 days",
    trend: "up",
  },
  {
    id: "payout",
    label: "Next payout",
    value: "$2,340",
    note: "Scheduled Dec 14",
    trend: "neutral",
  },
];

export const DAILY_REVENUE: DailyRevenuePoint[] = [
  { date: "Dec 2", shortDay: "2", revenue: 1180, orders: 15 },
  { date: "Dec 3", shortDay: "3", revenue: 1420, orders: 18 },
  { date: "Dec 4", shortDay: "4", revenue: 960, orders: 12 },
  { date: "Dec 5", shortDay: "5", revenue: 1790, orders: 22 },
  { date: "Dec 6", shortDay: "6", revenue: 2140, orders: 27 },
  { date: "Dec 7", shortDay: "7", revenue: 1310, orders: 16 },
  { date: "Dec 8", shortDay: "8", revenue: 1090, orders: 14 },
  { date: "Dec 9", shortDay: "9", revenue: 1580, orders: 20 },
  { date: "Dec 10", shortDay: "10", revenue: 1860, orders: 23 },
  { date: "Dec 11", shortDay: "11", revenue: 1490, orders: 17, isToday: true },
];

export const CHANNEL_BREAKDOWN: ChannelItem[] = [
  {
    id: "direct",
    name: "Direct storefront",
    amount: 8740,
    share: 59,
    orders: 108,
    tone: "primary",
  },
  {
    id: "wholesale",
    name: "Wholesale",
    amount: 3410,
    share: 23,
    orders: 19,
    tone: "dark",
  },
  {
    id: "marketplace",
    name: "Marketplaces",
    amount: 1925,
    share: 13,
    orders: 43,
    tone: "muted",
  },
  {
    id: "gift",
    name: "Gift cards",
    amount: 745,
    share: 5,
    orders: 14,
    tone: "outline",
  },
];

export const RECENT_ORDERS: OrderRecord[] = [
  {
    id: "ORD-4829",
    customer: "Hannah Lindqvist",
    email: "hannah@lindqvist.se",
    item: "Waxed Canvas Tote · Olive",
    status: "paid",
    date: "Dec 11, 18:14",
    amount: 118.0,
  },
  {
    id: "ORD-4828",
    customer: "Marcus Reid",
    email: "m.reid@fastmail.com",
    item: "Desk Mat + Brass Tray",
    status: "pending",
    date: "Dec 11, 16:42",
    amount: 94.0,
  },
  {
    id: "ORD-4827",
    customer: "Priya Nair",
    email: "priya.nair@studio9.in",
    item: "Field Notebook Pack (3x)",
    status: "paid",
    date: "Dec 11, 13:05",
    amount: 42.0,
  },
  {
    id: "ORD-4826",
    customer: "Tomasz Kowalski",
    email: "tomasz@kowalski.pl",
    item: "Machined Pen · Raw Brass",
    status: "paid",
    date: "Dec 10, 20:51",
    amount: 76.0,
  },
  {
    id: "ORD-4825",
    customer: "Claire Beaumont",
    email: "claire@atelierb.fr",
    item: "Wholesale Starter Bundle",
    status: "paid",
    date: "Dec 10, 14:22",
    amount: 340.0,
  },
  {
    id: "ORD-4824",
    customer: "Devon Brooks",
    email: "devon.brooks@hey.com",
    item: "Merino Beanie · Charcoal",
    status: "refunded",
    date: "Dec 10, 09:18",
    amount: 48.0,
  },
  {
    id: "ORD-4823",
    customer: "Nora Takahashi",
    email: "nora@kuroda.jp",
    item: "Ceramic Pour-Over Dripper",
    status: "paid",
    date: "Dec 9, 19:03",
    amount: 64.0,
  },
  {
    id: "ORD-4822",
    customer: "Owen Gallagher",
    email: "owen@gallagher.ie",
    item: "Leather Cord Organizer",
    status: "pending",
    date: "Dec 9, 11:37",
    amount: 38.0,
  },
];
