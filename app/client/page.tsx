/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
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
import { Eye, CalendarPlus, CalendarCheck, Wallet, X, Plus } from "lucide-react";

type ReservationStatus = "Confirmed" | "Completed" | "Cancelled" | "Pending";

const activeReservationDetails: {
  id: string;
  cottageName: string;
  date: string;
  time: string;
  status: ReservationStatus;
}[] = [
  { id: "RSV-001", cottageName: "Cottage A – Pool View", date: "Mar 20–22, 2026", time: "2:00 PM – 11:00 AM", status: "Confirmed" },
  { id: "RSV-002", cottageName: "Cottage B – Garden", date: "Apr 5–7, 2026", time: "3:00 PM – 10:00 AM", status: "Pending" },
  { id: "RSV-005", cottageName: "Cottage B – Garden", date: "Jan 15–17, 2026", time: "1:00 PM – 11:00 AM", status: "Cancelled" },
];

const ROWS_PER_PAGE = 5;

const STATS = {
  activeReservation: 2,
  totalBooking: 5,
  pendingPayments: 1,
};

function ReservationStatusBadge({ status }: { status: ReservationStatus }) {
  const colorClasses =
    status === "Confirmed"
      ? "bg-emerald-100 text-emerald-800"
      : status === "Pending"
        ? "bg-amber-100 text-amber-800"
        : status === "Completed"
          ? "bg-slate-100 text-slate-800"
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

export default function StudentDashboardPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ReservationStatus | "all">("all");
  const [selectedReservation, setSelectedReservation] = useState<(typeof activeReservationDetails)[number] | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);

  const filteredReservations = useMemo(
    () =>
      activeReservationDetails.filter((res) => {
        const q = search.trim().toLowerCase();
        const matchesSearch =
          q.length === 0 ||
          res.id.toLowerCase().includes(q) ||
          res.cottageName.toLowerCase().includes(q) ||
          res.date.toLowerCase().includes(q) ||
          res.time.toLowerCase().includes(q);
        const matchesStatus = statusFilter === "all" || res.status === statusFilter;
        return matchesSearch && matchesStatus;
      }),
    [search, statusFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filteredReservations.length / ROWS_PER_PAGE));
  const paginatedReservations = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE;
    return filteredReservations.slice(start, start + ROWS_PER_PAGE);
  }, [filteredReservations, page]);

  const from = filteredReservations.length === 0 ? 0 : (page - 1) * ROWS_PER_PAGE + 1;
  const to = filteredReservations.length === 0 ? 0 : Math.min(page * ROWS_PER_PAGE, filteredReservations.length);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-md font-semibold tracking-tight">
            Fontana Blue Resort Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Track your reservations and payment status.
          </p>
        </div>
        <Button
          asChild
          className="bg-green-600 hover:bg-green-700 text-white shrink-0"
        >
          <Link href="/client/cottage" className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Book New Cottage
          </Link>
        </Button>
      </div>

      {/* Summary cards */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 px-4 py-3 pb-2 bg-green-500 text-white">
            <CardTitle className="text-sm font-medium">
              Active Reservation
            </CardTitle>
            <CalendarCheck className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{STATS.activeReservation}</p>
              <p className="text-xs text-muted-foreground text-right">Currently active</p>
            </div>
          </CardContent>
        </div>
        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 px-4 py-3 pb-2 bg-purple-500 text-white">
            <CardTitle className="text-sm font-medium">
              Total Booking
            </CardTitle>
            <CalendarPlus className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{STATS.totalBooking}</p>
              <p className="text-xs text-muted-foreground text-right">All-time bookings</p>
            </div>
          </CardContent>
        </div>
        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 px-4 py-3 pb-2 bg-orange-500 text-white">
            <CardTitle className="text-sm font-medium">
              Pending Payments
            </CardTitle>
            <Wallet className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{STATS.pendingPayments}</p>
              <p className="text-xs text-muted-foreground text-right">Awaiting payment</p>
            </div>
          </CardContent>
        </div>
      </section>

      {/* Active Reservation Details table */}
      <div className="border border-border bg-card">
        <CardHeader className="pb-3 border-b bg-muted/40">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle className="text-base font-semibold">
                Active Reservation Details
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Your cottage reservations with ID, date, and status.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Input
                placeholder="Search ID, cottage, or date..."
                className="h-9 w-full text-sm sm:w-56"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <select
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm sm:w-40"
                value={statusFilter}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setStatusFilter(e.target.value === "all" ? "all" : (e.target.value as ReservationStatus))
                }
              >
                <option value="all">All status</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Cottage Name</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedReservations.map((res) => (
                <TableRow key={res.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {res.id}
                  </TableCell>
                  <TableCell className="font-medium">{res.cottageName}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{res.date}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{res.time}</TableCell>
                  <TableCell>
                    <ReservationStatusBadge status={res.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      className="h-8 gap-1.5 rounded-sm bg-cyan-500 px-4 text-xs text-white hover:bg-cyan-600"
                      onClick={() => {
                        setSelectedReservation(res);
                        setShowDetailsDialog(true);
                      }}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </div>

      {showDetailsDialog && selectedReservation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 border-b">
              <div>
                <CardTitle className="text-base font-semibold">Reservation Details</CardTitle>
                <p className="text-xs text-muted-foreground">Cottage reservation information.</p>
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
                <p className="text-sm font-medium">Cottage</p>
                <p className="text-sm text-muted-foreground">{selectedReservation.cottageName}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Reservation ID</p>
                <p className="font-mono text-sm text-muted-foreground">{selectedReservation.id}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Date</p>
                <p className="text-sm text-muted-foreground">{selectedReservation.date}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Time</p>
                <p className="text-sm text-muted-foreground">{selectedReservation.time}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium">Status</p>
                <ReservationStatusBadge status={selectedReservation.status} />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

