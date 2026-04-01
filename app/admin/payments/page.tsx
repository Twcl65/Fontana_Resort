"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { CheckCircle2, Clock, Image as ImageIcon, XCircle } from "lucide-react";

type PaymentStatus = "Pending" | "Verified" | "Rejected";
type PaymentRecord = {
  id: string;
  booking: string;
  guest: string;
  cottageName: string;
  numberOfGuests: string;
  reservationDate: string;
  amount: string;
  method: string;
  status: PaymentStatus;
  date: string;
  proofFileName: string;
};

const initialPayments: PaymentRecord[] = [
  {
    id: "PAY-101",
    booking: "RSV-014",
    guest: "Maria Santos",
    cottageName: "Cottage A - Pool View",
    numberOfGuests: "20 Person",
    reservationDate: "Mar 27, 2026",
    amount: "₱8,500",
    method: "GCash",
    status: "Verified",
    date: "Mar 27, 2026",
    proofFileName: "maria_payment_receipt.png"
  },
  {
    id: "PAY-102",
    booking: "RSV-015",
    guest: "Juan Cruz",
    cottageName: "Cottage B - Garden",
    numberOfGuests: "15 Person",
    reservationDate: "Mar 28, 2026",
    amount: "₱7,200",
    method: "Bank",
    status: "Pending",
    date: "Mar 28, 2026",
    proofFileName: "juan_payment_receipt.jpg"
  },
  {
    id: "PAY-103",
    booking: "RSV-016",
    guest: "Ana Reyes",
    cottageName: "Ocean View Cottage",
    numberOfGuests: "10 Person",
    reservationDate: "Mar 26, 2026",
    amount: "₱9,000",
    method: "GCash",
    status: "Verified",
    date: "Mar 26, 2026",
    proofFileName: "ana_payment_receipt.png"
  }
];

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState<PaymentRecord[]>(initialPayments);
  const [isReviewOpen, setIsReviewOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<PaymentRecord | null>(null);

  const openReviewDialog = (payment: PaymentRecord) => {
    setSelectedPayment(payment);
    setIsReviewOpen(true);
  };

  const totalPayments = payments.length;
  const pendingPayments = payments.filter((item) => item.status === "Pending").length;
  const rejectedPayments = payments.filter((item) => item.status === "Rejected").length;

  const updatePaymentStatus = (status: PaymentStatus) => {
    if (!selectedPayment) return;
    setPayments((prev) =>
      prev.map((item) =>
        item.id === selectedPayment.id
          ? { ...item, status }
          : item
      )
    );
    setIsReviewOpen(false);
    setSelectedPayment(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-md font-semibold tracking-tight">Payments</h1>
        <p className="text-xs text-muted-foreground">
          Verify proofs and track settlements across bookings.
        </p>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 bg-white px-4 py-3 pb-2 text-foreground">
            <CardTitle className="text-sm font-medium">Total Payments</CardTitle>
            <CheckCircle2 className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{totalPayments}</p>
              <p className="text-right text-xs text-muted-foreground">All payment records</p>
            </div>
          </CardContent>
        </div>

        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 bg-white px-4 py-3 pb-2 text-foreground">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <Clock className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{pendingPayments}</p>
              <p className="text-right text-xs text-muted-foreground">Awaiting verification</p>
            </div>
          </CardContent>
        </div>

        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 bg-white px-4 py-3 pb-2 text-foreground">
            <CardTitle className="text-sm font-medium">Rejected Payments</CardTitle>
            <XCircle className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{rejectedPayments}</p>
              <p className="text-right text-xs text-muted-foreground">Marked as rejected</p>
            </div>
          </CardContent>
        </div>
      </section>

      <div className="border border-border bg-card">
        <CardHeader className="border-b bg-muted/40 pb-3">
          <CardTitle className="text-base font-semibold">Payment log</CardTitle>
          <p className="text-xs text-muted-foreground">Recent transactions from guests.</p>
        </CardHeader>
        <CardContent className="pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>Payment ID</TableHead>
                <TableHead>Booking</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{p.id}</TableCell>
                  <TableCell className="font-medium">{p.booking}</TableCell>
                  <TableCell className="text-sm">{p.guest}</TableCell>
                  <TableCell className="text-sm">{p.amount}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{p.method}</TableCell>
                  <TableCell>
                    {p.status === "Verified" ? (
                      <Badge variant="outline" className="gap-1 rounded-full border-emerald-200 bg-emerald-50 text-emerald-800">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified
                      </Badge>
                    ) : p.status === "Rejected" ? (
                      <Badge variant="outline" className="gap-1 rounded-full border-red-200 bg-red-50 text-red-800">
                        <XCircle className="h-3 w-3" />
                        Rejected
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="gap-1 rounded-full border-amber-200 bg-amber-50 text-amber-800">
                        <Clock className="h-3 w-3" />
                        Pending
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{p.date}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      size="sm"
                      className="h-8 bg-green-600 text-xs text-white hover:bg-green-700"
                      onClick={() => openReviewDialog(p)}
                      disabled={p.status === "Verified" || p.status === "Rejected"}
                    >
                      Verify
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </div>

      <Dialog
        open={isReviewOpen}
        onOpenChange={(open) => {
          setIsReviewOpen(open);
          if (!open) setSelectedPayment(null);
        }}
      >
        <DialogContent className="max-w-2xl gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Verify Payment</DialogTitle>
            <DialogDescription>
              Review proof of payment and client booking details.
            </DialogDescription>
          </DialogHeader>

          {selectedPayment && (
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Payment Picture</p>
                <div className="flex h-52 items-center justify-center rounded-md border border-dashed border-slate-300 bg-slate-50">
                  <div className="flex flex-col items-center gap-1 text-center">
                    <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    <p className="text-xs font-medium">{selectedPayment.proofFileName}</p>
                    <p className="text-[0.7rem] text-muted-foreground">
                      Proof of payment preview placeholder
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-md border border-border bg-muted/30 p-3">
                <p className="text-xs font-medium text-muted-foreground">Client Information</p>
                <div className="grid gap-2 text-xs">
                  <div>
                    <p className="uppercase tracking-wide text-muted-foreground">Booking ID</p>
                    <p className="font-medium text-foreground">{selectedPayment.booking}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wide text-muted-foreground">Guest Name</p>
                    <p className="font-medium text-foreground">{selectedPayment.guest}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wide text-muted-foreground">Cottage</p>
                    <p className="font-medium text-foreground">{selectedPayment.cottageName}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wide text-muted-foreground">Number of Guests</p>
                    <p className="font-medium text-foreground">{selectedPayment.numberOfGuests}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wide text-muted-foreground">Reservation Date</p>
                    <p className="font-medium text-foreground">{selectedPayment.reservationDate}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wide text-muted-foreground">Total Price</p>
                    <p className="font-semibold text-emerald-700">{selectedPayment.amount}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wide text-muted-foreground">Payment Method</p>
                    <p className="font-medium text-foreground">{selectedPayment.method}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="destructive"
              onClick={() => updatePaymentStatus("Rejected")}
            >
              Reject
            </Button>
            <Button
              type="button"
              className="bg-green-600 text-white hover:bg-green-700"
              onClick={() => updatePaymentStatus("Verified")}
            >
              Approve
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
