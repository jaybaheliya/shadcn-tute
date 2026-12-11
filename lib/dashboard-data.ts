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
  name: "Deccan Goods",
  location: "Bengaluru",
  periodLabel: "Dec 2 – Dec 11, 2026",
  environment: "Live",
};

export const KPI_METRICS: KpiMetric[] = [
  {
    id: "revenue",
    label: "Gross revenue",
    value: "₹2,14,800",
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
    value: "₹1,167",
    note: "+₹45 vs prior 10 days",
    trend: "up",
  },
  {
    id: "payout",
    label: "Next payout",
    value: "₹34,200",
    note: "Scheduled Dec 14 · HDFC",
    trend: "neutral",
  },
];

export const DAILY_REVENUE: DailyRevenuePoint[] = [
  { date: "Dec 2", shortDay: "2", revenue: 17200, orders: 15 },
  { date: "Dec 3", shortDay: "3", revenue: 20600, orders: 18 },
  { date: "Dec 4", shortDay: "4", revenue: 14100, orders: 12 },
  { date: "Dec 5", shortDay: "5", revenue: 25800, orders: 22 },
  { date: "Dec 6", shortDay: "6", revenue: 31200, orders: 27 },
  { date: "Dec 7", shortDay: "7", revenue: 19100, orders: 16 },
  { date: "Dec 8", shortDay: "8", revenue: 15900, orders: 14 },
  { date: "Dec 9", shortDay: "9", revenue: 22800, orders: 20 },
  { date: "Dec 10", shortDay: "10", revenue: 26400, orders: 23 },
  { date: "Dec 11", shortDay: "11", revenue: 21700, orders: 17, isToday: true },
];

export const CHANNEL_BREAKDOWN: ChannelItem[] = [
  {
    id: "direct",
    name: "Direct storefront",
    amount: 126730,
    share: 59,
    orders: 108,
    tone: "primary",
  },
  {
    id: "upi",
    name: "UPI & WhatsApp",
    amount: 49400,
    share: 23,
    orders: 34,
    tone: "dark",
  },
  {
    id: "marketplace",
    name: "Marketplaces",
    amount: 27920,
    share: 13,
    orders: 29,
    tone: "muted",
  },
  {
    id: "popups",
    name: "Studio pop-ups",
    amount: 10750,
    share: 5,
    orders: 13,
    tone: "outline",
  },
];

export const RECENT_ORDERS: OrderRecord[] = [
  {
    id: "ORD-4829",
    customer: "Ananya Kulkarni",
    email: "ananya.k@fastmail.com",
    item: "Khadi Canvas Tote · Olive",
    status: "paid",
    date: "Dec 11, 18:14",
    amount: 1850.0,
  },
  {
    id: "ORD-4828",
    customer: "Rohan Deshmukh",
    email: "rohan@deshmukh.in",
    item: "Desk Mat + Brass Pen Tray",
    status: "pending",
    date: "Dec 11, 16:42",
    amount: 2490.0,
  },
  {
    id: "ORD-4827",
    customer: "Meera Iyer",
    email: "meera.iyer@zoho.com",
    item: "Handbound Grid Notebook (3x)",
    status: "paid",
    date: "Dec 11, 13:05",
    amount: 780.0,
  },
  {
    id: "ORD-4826",
    customer: "Vikramjit Singh",
    email: "vikramjit@hey.com",
    item: "Machined Brass Pen · Raw",
    status: "paid",
    date: "Dec 10, 20:51",
    amount: 1450.0,
  },
  {
    id: "ORD-4825",
    customer: "Kavita Menon",
    email: "kavita@menoncraft.in",
    item: "Studio Wholesale Bundle",
    status: "paid",
    date: "Dec 10, 14:22",
    amount: 6400.0,
  },
  {
    id: "ORD-4824",
    customer: "Siddharth Joshi",
    email: "sid.joshi@gmail.com",
    item: "Kullu Wool Cap · Charcoal",
    status: "refunded",
    date: "Dec 10, 09:18",
    amount: 950.0,
  },
  {
    id: "ORD-4823",
    customer: "Priya Nair",
    email: "priya.nair@studio9.in",
    item: "Kansa Pour-Over Dripper",
    status: "paid",
    date: "Dec 9, 19:03",
    amount: 1620.0,
  },
  {
    id: "ORD-4822",
    customer: "Arjun Chatterjee",
    email: "arjun@chatterjee.org",
    item: "Vegetable-Tanned Cord Wrap",
    status: "pending",
    date: "Dec 9, 11:37",
    amount: 690.0,
  },
];
