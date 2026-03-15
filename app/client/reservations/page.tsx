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
import { X, Eye } from "lucide-react";

type ReservationStatus = "Pending" | "Confirmed" | "Cancelled";
type PaymentMethod = "gcash" | "bank" | "card";

const ROWS_PER_PAGE = 5;

type Reservation = {
  id: string;
  dorm: string;
  date: string;
  guest: string;
  payment: "Paid" | "Unpaid" | "Refunded";
  status: "Pending" | "Confirmed" | "Cancelled";
};

const initialReservations: Reservation[] = [
  {
    id: "RSV-001",
    dorm: "Cottage A – Pool View",
    date: "March 12, 2026",
    guest: "20 People",
    payment: "Unpaid",
    status: "Pending"
  },
  {
    id: "RSV-002",
    dorm: "Cottage B – Garden View",
    date: "March 21, 2026",
    guest: "15 People",
    payment: "Paid",
    status: "Confirmed"
  },
  {
    id: "RSV-003",
    dorm: "Ocean View Cottage",
    date: "February 20, 2026",
    guest: "6 People",
    payment: "Refunded",
    status: "Cancelled"
  },
  {
    id: "RSV-004",
    dorm: "Cottage C – Beachfront",
    date: "March 25, 2026",
    guest: "10 People",
    payment: "Paid",
    status: "Confirmed"
  },
  {
    id: "RSV-005",
    dorm: "Family Cottage – Garden Side",
    date: "March 28, 2026",
    guest: "12 People",
    payment: "Unpaid",
    status: "Pending"
  },
  {
    id: "RSV-006",
    dorm: "Barkada Cottage – Pool Area",
    date: "April 2, 2026",
    guest: "18 People",
    payment: "Paid",
    status: "Confirmed"
  },
  {
    id: "RSV-007",
    dorm: "Sunset View Cottage",
    date: "April 5, 2026",
    guest: "8 People",
    payment: "Refunded",
    status: "Cancelled"
  },
  {
    id: "RSV-008",
    dorm: "VIP Cottage – Private Pool",
    date: "April 10, 2026",
    guest: "5 People",
    payment: "Paid",
    status: "Confirmed"
  }
];

function StatusBadge({ status }: { status: ReservationStatus }) {
  const colorClasses =
    status === "Confirmed"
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

export default function StudentReservationsPage() {
  const [reservationsData, setReservationsData] =
    useState<Reservation[]>(initialReservations);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ReservationStatus | "all">("all");
  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("gcash");
  const [showGcashPaymentSection, setShowGcashPaymentSection] =
    useState(false);
  const [uploadFileName, setUploadFileName] = useState<string | null>(null);

  const filteredReservations = useMemo(
    () =>
      reservationsData.filter((res) => {
        const q = search.trim().toLowerCase();
  
        const matchesSearch =
          q.length === 0 ||
          res.id.toLowerCase().includes(q) ||
          res.dorm.toLowerCase().includes(q) ||
          res.guest.toLowerCase().includes(q);
  
        const matchesStatus =
          statusFilter === "all" || res.status === statusFilter;
  
        return matchesSearch && matchesStatus;
      }),
    [reservationsData, search, statusFilter]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredReservations.length / ROWS_PER_PAGE)
  );

  const paginatedReservations = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE;
    const end = start + ROWS_PER_PAGE;
    return filteredReservations.slice(start, end);
  }, [filteredReservations, page]);

  const from =
    filteredReservations.length === 0
      ? 0
      : (page - 1) * ROWS_PER_PAGE + 1;
  const to =
    filteredReservations.length === 0
      ? 0
      : Math.min(page * ROWS_PER_PAGE, filteredReservations.length);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h4 className="text-md font-semibold tracking-tight">
            My Reservations
          </h4>
          <p className="text-sm text-muted-foreground">
            View the status and details of your dorm reservations.
          </p>
        </div>
      </div>

      <div className="border border-gray-300 bg-white">
        <CardHeader className="pb-3 border-b bg-muted/40">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle className="text-sm font-semibold text-slate-800">
                Reservations
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Current and past reservation requests.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Input
                placeholder="Search Rservation ID, Cottage Name, or Guest..."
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
                      : (e.target.value as ReservationStatus)
                  )
                }
              >
                <option value="all">All status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <Table bordered={false}>
            <TableHeader>
  <TableRow>
    <TableHead>ID</TableHead>
    <TableHead>Cottage Name</TableHead>
    <TableHead>Reservation Date</TableHead>
    <TableHead>Guest</TableHead>
    <TableHead>Payment</TableHead>
    <TableHead>Status</TableHead>
    <TableHead className="text-right pr-4 font-semibold text-slate-600">
      Actions
    </TableHead>
  </TableRow>
</TableHeader>
            <TableBody>
              {paginatedReservations.map((res) => (
                <TableRow key={res.id}>
                <TableCell className="text-xs font-mono text-slate-500">
                  {res.id}
                </TableCell>
              
                <TableCell className="text-sm font-medium text-slate-800">
                  {res.dorm}
                </TableCell>
              
                <TableCell className="text-xs text-slate-700">
                  {res.date}
                </TableCell>
              
                <TableCell className="text-xs text-slate-700">
                  {res.guest}
                </TableCell>
              
                <TableCell className="text-xs text-slate-700">
                  {res.payment}
                </TableCell>
              
                <TableCell>
                  <StatusBadge status={res.status} />
                </TableCell>
              
                <TableCell className="pr-4">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 gap-1.5 rounded-sm bg-cyan-500 px-4 text-xs text-white hover:bg-cyan-600"
                      onClick={() => {
                        setSelectedReservation(res);
                        setShowDetailsDialog(true);
                      }}
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
              ))}
            </TableBody>
          </Table>

          
        </CardContent>
      </div>

      {/* Reservation details dialog */}
{showDetailsDialog && selectedReservation && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
    <Card className="w-full max-w-md border border-border bg-card">
      
      <CardHeader className="flex flex-row items-start justify-between border-b pb-2">
        <div>
          <CardTitle className="text-base font-semibold">
            Reservation Details
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            View the details of your reservation.
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-full hover:bg-muted"
          onClick={() => setShowDetailsDialog(false)}
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>

      <CardContent className="space-y-3 pt-4">

        <div className="space-y-1">
          <p className="text-sm font-medium">Reservation ID</p>
          <p className="font-mono text-sm text-muted-foreground">
            {selectedReservation.id}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium">Cottage Name</p>
          <p className="text-sm text-muted-foreground">
            {selectedReservation.dorm}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium">Reservation Date</p>
          <p className="text-sm text-muted-foreground">
            {selectedReservation.date}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium">Guest</p>
          <p className="text-sm text-muted-foreground">
            {selectedReservation.guest}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium">Payment</p>
          <p className="text-sm text-muted-foreground">
            {selectedReservation.payment}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium">Status</p>
          <StatusBadge status={selectedReservation.status} />
        </div>

      </CardContent>

    </Card>
  </div>
)}
    
    </div>
  );
}

