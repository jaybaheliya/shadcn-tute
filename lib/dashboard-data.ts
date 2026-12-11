export type OrderStatus = "paid" | "pending" | "refunded";
export type PeriodKey = "10d" | "30d";

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  note: string;
  tooltip: string;
}

export interface DailyRevenuePoint {
  date: string;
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

export interface TargetProgressItem {
  id: string;
  label: string;
  currentLabel: string;
  value: number;
}

export interface TopProductItem {
  sku: string;
  name: string;
  category: string;
  price: number;
  sold10d: number;
  stock: number;
  lowStock?: boolean;
}

export interface ActivityNotice {
  id: string;
  title: string;
  detail: string;
  time: string;
}

export const PAYMENT_METHODS = [
  "UPI · GPay",
  "UPI · PhonePe",
  "Visa / Mastercard",
  "HDFC NetBanking",
  "COD Verified",
  "NEFT Invoice",
] as const;

export interface OrderRecord {
  id: string;
  customer: string;
  initials: string;
  email: string;
  city: string;
  paymentMethod: string;
  item: string;
  status: OrderStatus;
  date: string;
  amount: number;
}

export const WORKSPACE = {
  name: "Deccan Goods",
  location: "Bengaluru",
  operatorName: "Jay B.",
  operatorInitials: "JB",
  operatorRole: "Owner",
  environment: "Live",
};

export const PERIOD_OPTIONS: { value: PeriodKey; label: string; range: string }[] = [
  { value: "10d", label: "Last 10 days", range: "Dec 2 – Dec 11, 2026" },
  { value: "30d", label: "Last 30 days", range: "Nov 12 – Dec 11, 2026" },
];

export const KPI_BY_PERIOD: Record<PeriodKey, KpiMetric[]> = {
  "10d": [
    {
      id: "revenue",
      label: "Gross revenue",
      value: "₹2,14,800",
      note: "+9.4% vs prior 10 days",
      tooltip: "Includes GST before gateway fees",
    },
    {
      id: "orders",
      label: "Orders",
      value: "184",
      note: "171 paid · 9 pending",
      tooltip: "4 refunded orders excluded from paid count",
    },
    {
      id: "aov",
      label: "Average order",
      value: "₹1,167",
      note: "+₹45 vs prior 10 days",
      tooltip: "Gross revenue divided by total orders",
    },
    {
      id: "payout",
      label: "Next payout",
      value: "₹34,200",
      note: "Scheduled Dec 14 · HDFC",
      tooltip: "Settled net of 1.9% Razorpay fee",
    },
  ],
  "30d": [
    {
      id: "revenue",
      label: "Gross revenue",
      value: "₹6,18,400",
      note: "+14.1% vs prior 30 days",
      tooltip: "Includes GST before gateway fees",
    },
    {
      id: "orders",
      label: "Orders",
      value: "532",
      note: "498 paid · 21 pending",
      tooltip: "13 refunded orders in this 30-day window",
    },
    {
      id: "aov",
      label: "Average order",
      value: "₹1,162",
      note: "+₹62 vs prior 30 days",
      tooltip: "Gross revenue divided by total orders",
    },
    {
      id: "payout",
      label: "Next payout",
      value: "₹34,200",
      note: "Scheduled Dec 14 · HDFC",
      tooltip: "Settled net of 1.9% Razorpay fee",
    },
  ],
};

export const DAILY_REVENUE: DailyRevenuePoint[] = [
  { date: "Dec 2", revenue: 17200, orders: 15 },
  { date: "Dec 3", revenue: 20600, orders: 18 },
  { date: "Dec 4", revenue: 14100, orders: 12 },
  { date: "Dec 5", revenue: 25800, orders: 22 },
  { date: "Dec 6", revenue: 31200, orders: 27 },
  { date: "Dec 7", revenue: 19100, orders: 16 },
  { date: "Dec 8", revenue: 15900, orders: 14 },
  { date: "Dec 9", revenue: 22800, orders: 20 },
  { date: "Dec 10", revenue: 26400, orders: 23 },
  { date: "Dec 11", revenue: 21700, orders: 17, isToday: true },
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

export const TARGET_PROGRESS: TargetProgressItem[] = [
  {
    id: "goal",
    label: "December target (₹3,00,000)",
    currentLabel: "₹2,14,800 · 72%",
    value: 72,
  },
  {
    id: "dispatch",
    label: "Same-day dispatch SLA",
    currentLabel: "169 / 184 · 92%",
    value: 92,
  },
  {
    id: "stock",
    label: "Catalog in stock",
    currentLabel: "22 / 26 SKUs · 85%",
    value: 85,
  },
];

export const TOP_PRODUCTS: TopProductItem[] = [
  {
    sku: "DG-104",
    name: "Khadi Canvas Tote · Olive",
    category: "Carry",
    price: 1850,
    sold10d: 42,
    stock: 19,
  },
  {
    sku: "DG-209",
    name: "Machined Brass Pen · Raw",
    category: "Desk",
    price: 1450,
    sold10d: 36,
    stock: 28,
  },
  {
    sku: "DG-312",
    name: "Kansa Pour-Over Dripper",
    category: "Kitchen",
    price: 1620,
    sold10d: 29,
    stock: 4,
    lowStock: true,
  },
  {
    sku: "DG-118",
    name: "Desk Mat + Brass Pen Tray",
    category: "Desk",
    price: 2490,
    sold10d: 24,
    stock: 11,
  },
  {
    sku: "DG-405",
    name: "Handbound Grid Notebook (3x)",
    category: "Paper",
    price: 780,
    sold10d: 51,
    stock: 64,
  },
  {
    sku: "DG-502",
    name: "Kullu Wool Cap · Charcoal",
    category: "Apparel",
    price: 950,
    sold10d: 18,
    stock: 3,
    lowStock: true,
  },
];

export const ACTIVITY_NOTICES: ActivityNotice[] = [
  {
    id: "n1",
    title: "HDFC payout #882 queued",
    detail: "₹34,200 scheduled for Dec 14 settlement.",
    time: "18m ago",
  },
  {
    id: "n2",
    title: "Low stock: Kansa Pour-Over",
    detail: "Only 4 units left in Bengaluru warehouse.",
    time: "2h ago",
  },
  {
    id: "n3",
    title: "ORD-4828 pending payment",
    detail: "Awaiting NetBanking confirmation from buyer.",
    time: "4h ago",
  },
];

export const RECENT_ORDERS: OrderRecord[] = [
  {
    id: "ORD-4829",
    customer: "Ananya Kulkarni",
    initials: "AK",
    email: "ananya.k@fastmail.com",
    city: "Pune, MH",
    paymentMethod: "UPI · GPay",
    item: "Khadi Canvas Tote · Olive",
    status: "paid",
    date: "Dec 11, 18:14",
    amount: 1850.0,
  },
  {
    id: "ORD-4828",
    customer: "Rohan Deshmukh",
    initials: "RD",
    email: "rohan@deshmukh.in",
    city: "Mumbai, MH",
    paymentMethod: "HDFC NetBanking",
    item: "Desk Mat + Brass Pen Tray",
    status: "pending",
    date: "Dec 11, 16:42",
    amount: 2490.0,
  },
  {
    id: "ORD-4827",
    customer: "Meera Iyer",
    initials: "MI",
    email: "meera.iyer@zoho.com",
    city: "Chennai, TN",
    paymentMethod: "UPI · PhonePe",
    item: "Handbound Grid Notebook (3x)",
    status: "paid",
    date: "Dec 11, 13:05",
    amount: 780.0,
  },
  {
    id: "ORD-4826",
    customer: "Vikramjit Singh",
    initials: "VS",
    email: "vikramjit@hey.com",
    city: "Chandigarh",
    paymentMethod: "Visa Credit · ••4418",
    item: "Machined Brass Pen · Raw",
    status: "paid",
    date: "Dec 10, 20:51",
    amount: 1450.0,
  },
  {
    id: "ORD-4825",
    customer: "Kavita Menon",
    initials: "KM",
    email: "kavita@menoncraft.in",
    city: "Kochi, KL",
    paymentMethod: "NEFT Invoice",
    item: "Studio Wholesale Bundle",
    status: "paid",
    date: "Dec 10, 14:22",
    amount: 6400.0,
  },
  {
    id: "ORD-4824",
    customer: "Siddharth Joshi",
    initials: "SJ",
    email: "sid.joshi@gmail.com",
    city: "Jaipur, RJ",
    paymentMethod: "UPI · Paytm",
    item: "Kullu Wool Cap · Charcoal",
    status: "refunded",
    date: "Dec 10, 09:18",
    amount: 950.0,
  },
  {
    id: "ORD-4823",
    customer: "Priya Nair",
    initials: "PN",
    email: "priya.nair@studio9.in",
    city: "Bengaluru, KA",
    paymentMethod: "UPI · BHIM",
    item: "Kansa Pour-Over Dripper",
    status: "paid",
    date: "Dec 9, 19:03",
    amount: 1620.0,
  },
  {
    id: "ORD-4822",
    customer: "Arjun Chatterjee",
    initials: "AC",
    email: "arjun@chatterjee.org",
    city: "Kolkata, WB",
    paymentMethod: "COD Verified",
    item: "Vegetable-Tanned Cord Wrap",
    status: "pending",
    date: "Dec 9, 11:37",
    amount: 690.0,
  },
];
