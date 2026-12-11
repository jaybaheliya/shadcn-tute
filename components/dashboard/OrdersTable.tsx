"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Eye,
  MoreHorizontal,
  RotateCcw,
  Search,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { OrderRecord, OrderStatus } from "@/lib/dashboard-data";

type StatusFilter = "all" | OrderStatus;

const STATUS_BADGE: Record<
  OrderStatus,
  { label: string; variant: "default" | "secondary" | "outline" | "destructive" }
> = {
  paid: { label: "Paid", variant: "secondary" },
  pending: { label: "Pending", variant: "outline" },
  refunded: { label: "Refunded", variant: "destructive" },
};

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

interface OrdersTableProps {
  orders: OrderRecord[];
  onRefundOrder: (orderId: string) => void;
}

export function OrdersTable({ orders, onRefundOrder }: OrdersTableProps) {
  const [status, setStatus] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [refundTarget, setRefundTarget] = useState<OrderRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedOrder =
    orders.find((order) => order.id === selectedOrderId) ?? null;

  const filteredOrders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return orders.filter((order) => {
      if (status !== "all" && order.status !== status) return false;
      if (!q) return true;
      return (
        order.id.toLowerCase().includes(q) ||
        order.customer.toLowerCase().includes(q) ||
        order.item.toLowerCase().includes(q) ||
        order.city.toLowerCase().includes(q)
      );
    });
  }, [orders, status, query]);

  async function handleCopyId(id: string) {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      window.setTimeout(
        () => setCopiedId((prev) => (prev === id ? null : prev)),
        1500
      );
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  function handleConfirmRefund() {
    if (!refundTarget) return;
    onRefundOrder(refundTarget.id);
    setRefundTarget(null);
  }

  const gstBreakup = selectedOrder
    ? {
        subtotal: selectedOrder.amount / 1.18,
        gst: selectedOrder.amount - selectedOrder.amount / 1.18,
      }
    : null;

  return (
    <>
      <Card id="orders">
        <CardHeader className="gap-3 sm:flex sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <CardTitle>Recent orders</CardTitle>
            <CardDescription>
              Showing {filteredOrders.length} of {orders.length} latest
              transactions · click a row for receipt
            </CardDescription>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Tabs
              value={status}
              onValueChange={(value) => setStatus(value as StatusFilter)}
            >
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="paid">Paid</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="refunded">Refunded</TabsTrigger>
              </TabsList>
            </Tabs>

            <div className="relative w-full sm:w-52">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter orders..."
                aria-label="Filter orders"
                className="pl-8"
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-[100px]">Order</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead className="hidden md:table-cell">Item</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>

            <TableBody>
              {filteredOrders.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    className="py-8 text-center text-sm text-muted-foreground"
                  >
                    No orders match &ldquo;{query}&rdquo;.
                  </TableCell>
                </TableRow>
              ) : (
                filteredOrders.map((order) => {
                  const badge = STATUS_BADGE[order.status];
                  return (
                    <TableRow
                      key={order.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedOrderId(order.id)}
                    >
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        {order.id}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar size="sm">
                            <AvatarFallback>{order.initials}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-foreground">
                              {order.customer}
                            </div>
                            <div className="text-xs text-muted-foreground md:hidden">
                              {order.item}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-muted-foreground md:table-cell">
                        {order.item}
                      </TableCell>
                      <TableCell>
                        <Badge variant={badge.variant}>{badge.label}</Badge>
                      </TableCell>
                      <TableCell className="hidden font-mono text-xs text-muted-foreground sm:table-cell">
                        {order.date}
                      </TableCell>
                      <TableCell className="text-right font-mono text-sm font-medium tabular-nums">
                        {formatInr(order.amount)}
                      </TableCell>
                      <TableCell
                        className="text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Actions for ${order.id}`}
                              />
                            }
                          >
                            <MoreHorizontal />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>{order.id}</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => setSelectedOrderId(order.id)}
                            >
                              <Eye />
                              View receipt
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              onClick={() => handleCopyId(order.id)}
                            >
                              {copiedId === order.id ? <Check /> : <Copy />}
                              {copiedId === order.id
                                ? "Copied ID"
                                : "Copy order ID"}
                            </DropdownMenuItem>
                            {order.status !== "refunded" && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  variant="destructive"
                                  onClick={() => setRefundTarget(order)}
                                >
                                  <RotateCcw />
                                  Issue refund
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Sheet
        open={selectedOrder !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedOrderId(null);
        }}
      >
        <SheetContent side="right">
          {selectedOrder && gstBreakup && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-2">
                  <SheetTitle className="font-mono">
                    {selectedOrder.id}
                  </SheetTitle>
                  <Badge variant={STATUS_BADGE[selectedOrder.status].variant}>
                    {STATUS_BADGE[selectedOrder.status].label}
                  </Badge>
                </div>
                <SheetDescription>{selectedOrder.date} · IST</SheetDescription>
              </SheetHeader>

              <div className="flex flex-col gap-5 px-6 pb-6">
                <Separator />

                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback>{selectedOrder.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {selectedOrder.customer}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {selectedOrder.email} · {selectedOrder.city}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-3.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Item</span>
                    <span className="text-right font-medium text-foreground">
                      {selectedOrder.item}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Payment</span>
                    <span className="font-mono text-xs text-foreground">
                      {selectedOrder.paymentMethod}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-sm tabular-nums">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Taxable value</span>
                    <span className="font-mono">
                      {formatInr(gstBreakup.subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>GST (18% incl.)</span>
                    <span className="font-mono">
                      {formatInr(gstBreakup.gst)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium text-foreground">
                    <span>Total</span>
                    <span className="font-mono">
                      {formatInr(selectedOrder.amount)}
                    </span>
                  </div>
                </div>
              </div>

              {selectedOrder.status !== "refunded" && (
                <SheetFooter>
                  <Button
                    variant="destructive"
                    onClick={() => setRefundTarget(selectedOrder)}
                  >
                    <RotateCcw />
                    Issue refund
                  </Button>
                </SheetFooter>
              )}
            </>
          )}
        </SheetContent>
      </Sheet>

      <AlertDialog
        open={refundTarget !== null}
        onOpenChange={(open) => {
          if (!open) setRefundTarget(null);
        }}
      >
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>
              Refund {refundTarget?.id}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {refundTarget
                ? `This marks ${formatInr(refundTarget.amount)} to ${refundTarget.customer} (${refundTarget.paymentMethod}) as refunded in this view.`
                : ""}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleConfirmRefund}
            >
              Confirm refund
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
