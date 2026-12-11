"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  PAYMENT_METHODS,
  TOP_PRODUCTS,
  type OrderRecord,
} from "@/lib/dashboard-data";

interface NewOrderDialogProps {
  onCreateOrder: (order: Omit<OrderRecord, "id" | "date" | "initials">) => void;
}

export function NewOrderDialog({ onCreateOrder }: NewOrderDialogProps) {
  const [open, setOpen] = useState(false);
  const [customer, setCustomer] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Bengaluru, KA");
  const [selectedSku, setSelectedSku] = useState(TOP_PRODUCTS[0].sku);
  const [paymentMethod, setPaymentMethod] = useState<string>(
    PAYMENT_METHODS[0]
  );
  const [note, setNote] = useState("");

  const product =
    TOP_PRODUCTS.find((p) => p.sku === selectedSku) ?? TOP_PRODUCTS[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = customer.trim();
    if (!trimmedName) return;

    onCreateOrder({
      customer: trimmedName,
      email: email.trim() || "buyer@example.in",
      city: city.trim() || "Bengaluru, KA",
      paymentMethod,
      item: product.name,
      status: paymentMethod === "COD Verified" ? "pending" : "paid",
      amount: product.price,
    });

    setCustomer("");
    setEmail("");
    setNote("");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button size="sm" />}>
        <Plus />
        New order
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record manual order</DialogTitle>
          <DialogDescription>
            Add a phone, WhatsApp, or studio counter order in INR.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label htmlFor="order-customer">Customer name</Label>
              <Input
                id="order-customer"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                placeholder="e.g. Neha Kulkarni"
                required
              />
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="order-city">City</Label>
              <Input
                id="order-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Bengaluru, KA"
              />
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="order-email">Email (optional)</Label>
            <Input
              id="order-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="neha@domain.in"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5">
              <Label>Item</Label>
              <Select
                value={selectedSku}
                onValueChange={(value) => {
                  if (value) setSelectedSku(value);
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TOP_PRODUCTS.map((item) => (
                    <SelectItem key={item.sku} value={item.sku}>
                      {item.name} (₹{item.price.toLocaleString("en-IN")})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-1.5">
              <Label>Payment</Label>
              <Select
                value={paymentMethod}
                onValueChange={(value) => {
                  if (value) setPaymentMethod(value);
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PAYMENT_METHODS.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-1.5">
            <Label htmlFor="order-note">Dispatch note (optional)</Label>
            <Textarea
              id="order-note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Gift wrap or courier instructions..."
              rows={2}
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Create · ₹{product.price.toLocaleString("en-IN")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
