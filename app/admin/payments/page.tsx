/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { useMemo, useState } from "react";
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
import { Input } from "@/components/ui/input";
import { PenSquare, Eye } from "lucide-react";

type PaymentStatus = "Paid" | "Pending" | "Overdue";
type PaymentMethod = "GCash" | "Cash" | "Bank Transfer";

const ROWS_PER_PAGE = 5;

type Payment = {
  id: string;
  roomNo: string;
  name: string;
  amount: string;
  method: PaymentMethod;
  status: PaymentStatus;
  referenceNo?: string;
  proofOfPaymentUrl?: string;
  date?: string;
};

const payments: Payment[] = [
  {
    id: "PAY-001",
    roomNo: "101",
    name: "Juan Dela Cruz",
    amount: "₱4,500",
    method: "GCash",
    status: "Paid",
    referenceNo: "GC-0001",
    proofOfPaymentUrl:
      "https://images.pexels.com/photos/4386374/pexels-photo-4386374.jpeg?auto=compress&cs=tinysrgb&w=800",
    date: "2026-03-01"
  },
  {
    id: "PAY-002",
    roomNo: "102",
    name: "Ana Reyes",
    amount: "₱3,800",
    method: "Cash",
    status: "Pending",
    date: "2026-03-05"
  },
  {
    id: "PAY-003",
    roomNo: "201",
    name: "Mark Lee",
    amount: "₱4,800",
    method: "GCash",
    status: "Paid"
  },
  {
    id: "PAY-004",
    roomNo: "202",
    name: "Maria Santos",
    amount: "₱5,200",
    method: "Bank Transfer",
    status: "Overdue"
  },
  {
    id: "PAY-005",
    roomNo: "301",
    name: "Carlos Reyes",
    amount: "₱6,500",
    method: "GCash",
    status: "Paid"
  },
  {
    id: "PAY-006",
    roomNo: "302",
    name: "Lara Bautista",
    amount: "₱6,500",
    method: "Cash",
    status: "Pending"
  }
];

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const colorClasses =
    status === "Paid"
      ? "bg-emerald-100 text-emerald-800"
      : status === "Pending"
        ? "bg-amber-100 text-amber-800"
        : "bg-red-100 text-red-800";

  return (
    <Badge
      className={`${colorClasses} rounded-full px-3 py-1 text-xs font-medium`}
      variant="outline"
    >
      {status}
    </Badge>
  );
}

export default function LandlordPaymentsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<PaymentStatus | "all">(
    "all"
  );
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);

  const filteredPayments = useMemo(
    () =>
      payments.filter((p) => {
        const matchesSearch =
          search.trim().length === 0 ||
          p.id.toLowerCase().includes(search.toLowerCase()) ||
          p.roomNo.toLowerCase().includes(search.toLowerCase()) ||
          p.name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === "all" || p.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [search, statusFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filteredPayments.length / ROWS_PER_PAGE));

  const paginatedPayments = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE;
    const end = start + ROWS_PER_PAGE;
    return filteredPayments.slice(start, end);
  }, [filteredPayments, page]);

  const from =
    filteredPayments.length === 0 ? 0 : (page - 1) * ROWS_PER_PAGE + 1;
  const to =
    filteredPayments.length === 0
      ? 0
      : Math.min(page * ROWS_PER_PAGE, filteredPayments.length);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Payments</h1>
          <p className="text-sm text-muted-foreground">
            Monitor tenant payments and settlement status.
          </p>
        </div>
      </div>

      <Card className="border border-gray-300 bg-white">
        <CardHeader className="pb-3 border-b bg-muted/40">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle className="text-sm font-semibold text-slate-800">
                Payments
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Payment records by tenant and room.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Input
                placeholder="Search ID, room, or name..."
                className="h-8 w-full bg-muted text-xs sm:w-56"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="h-8 w-full rounded-md border border-gray-300 bg-white px-2 text-xs sm:w-40"
                value={statusFilter}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setStatusFilter(
                    e.target.value === "all"
                      ? "all"
                      : (e.target.value as PaymentStatus)
                  )
                }
              >
                <option value="all">All statuses</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Room No.</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right pr-4 font-semibold text-slate-600">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedPayments.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="text-xs font-mono text-slate-500">
                    {p.id}
                  </TableCell>
                  <TableCell className="text-xs text-slate-700">{p.roomNo}</TableCell>
                  <TableCell className="text-sm font-medium text-slate-800">
                    {p.name}
                  </TableCell>
                  <TableCell className="text-xs text-slate-700">{p.amount}</TableCell>
                  <TableCell className="text-xs text-slate-700">{p.method}</TableCell>
                  <TableCell>
                    <PaymentStatusBadge status={p.status} />
                  </TableCell>
                  <TableCell className="pr-4">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2 text-[0.7rem] flex items-center gap-1 border-sky-400 text-sky-600 hover:bg-sky-50 hover:text-sky-600"
                        onClick={() => {
                          setSelectedPayment(p);
                          setShowDetailsDialog(true);
                        }}
                      >
                        <Eye className="h-3 w-3" />
                        View Details
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex flex-col gap-2 border-t px-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.7rem] text-muted-foreground">
              Showing {from}–{to} of {filteredPayments.length} payments
            </p>
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                className="h-7 px-2 text-[0.7rem]"
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
              >
                Previous
              </Button>
              <div className="flex items-center gap-1 text-[0.7rem]">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <Button
                    key={p}
                    variant={p === page ? "default" : "outline"}
                    size="sm"
                    className="h-7 w-7 px-0 text-[0.7rem]"
                    onClick={() => handlePageChange(p)}
                  >
                    {p}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                className="h-7 px-2 text-[0.7rem]"
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {showDetailsDialog && selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-xl border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Payment Details
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Full information about this tenant payment.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowDetailsDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">
                  {selectedPayment.name}
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Payment ID:{" "}
                  <span className="font-mono">{selectedPayment.id}</span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Room No.:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedPayment.roomNo}
                  </span>
                </p>
                {selectedPayment.date && (
                  <p className="text-[0.7rem] text-muted-foreground">
                    Date:{" "}
                    <span className="font-medium text-slate-900">
                      {selectedPayment.date}
                    </span>
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-[0.75rem] font-semibold text-slate-900">
                  Payment Summary
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Amount:{" "}
                  <span className="font-semibold text-slate-900">
                    {selectedPayment.amount}
                  </span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Method:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedPayment.method}
                  </span>
                </p>
                <p className="flex items-center gap-2 text-[0.7rem] text-muted-foreground">
                  Status:{" "}
                  <PaymentStatusBadge status={selectedPayment.status} />
                </p>
                {selectedPayment.referenceNo && (
                  <p className="text-[0.7rem] text-muted-foreground">
                    Reference No.:{" "}
                    <span className="font-medium text-slate-900">
                      {selectedPayment.referenceNo}
                    </span>
                  </p>
                )}
              </div>

              {selectedPayment.proofOfPaymentUrl && (
                <div className="space-y-1">
                  <p className="text-[0.75rem] font-semibold text-slate-900">
                    Proof of Payment
                  </p>
                  <div className="h-32 w-full max-w-xs overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                    <img
                      src={selectedPayment.proofOfPaymentUrl}
                      alt="Proof of payment"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowDetailsDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

