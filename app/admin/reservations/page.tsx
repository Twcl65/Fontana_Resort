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
import { PenSquare, Eye, Check } from "lucide-react";

type ReservationStatus = "Confirmed" | "Pending" | "Cancelled";

type Reservation = {
  id: string;
  roomNo: string;
  name: string;
  leasePeriod: string;
  paymentStatus: ReservationStatus;
  dormName: string;
  paymentMethod: string;
  amountPaid: number;
  referenceNo?: string;
  proofOfPaymentUrl?: string;
  email?: string;
  contact?: string;
};

const ROWS_PER_PAGE = 5;

const summaryCards = [
  {
    label: "Total Reservations",
    value: "12",
    badge: "All",
    badgeVariant: "secondary" as const
  },
  {
    label: "Confirmed",
    value: "6",
    badge: "Confirmed",
    badgeVariant: "success" as const
  },
  {
    label: "Pending",
    value: "4",
    badge: "Pending",
    badgeVariant: "warning" as const
  },
  {
    label: "Cancelled",
    value: "2",
    badge: "Cancelled",
    badgeVariant: "destructive" as const
  }
];

const reservations: Reservation[] = [
  {
    id: "RSV-001",
    roomNo: "102",
    name: "Juan Dela Cruz",
    leasePeriod: "Apr 2026 - Mar 2027",
    paymentStatus: "Pending",
    dormName: "North Gate Dorm",
    paymentMethod: "GCash",
    amountPaid: 13500,
    referenceNo: "GC-2026-0001",
    proofOfPaymentUrl:
      "https://images.pexels.com/photos/4386374/pexels-photo-4386374.jpeg?auto=compress&cs=tinysrgb&w=800",
    email: "juan.delacruz@example.com",
    contact: "09xx xxx xxxx"
  },
  {
    id: "RSV-002",
    roomNo: "301",
    name: "Ana Reyes",
    leasePeriod: "Mar 2026 - Feb 2027",
    paymentStatus: "Confirmed",
    dormName: "Sunrise Residences",
    paymentMethod: "Bank Transfer",
    amountPaid: 12000,
    referenceNo: "BT-1234567890",
    proofOfPaymentUrl:
      "https://images.pexels.com/photos/4968633/pexels-photo-4968633.jpeg?auto=compress&cs=tinysrgb&w=800",
    email: "ana.reyes@example.com",
    contact: "09xx xxx xxxx"
  },
  {
    id: "RSV-003",
    roomNo: "201",
    name: "Mark Lee",
    leasePeriod: "Feb 2026 - Jan 2027",
    paymentStatus: "Cancelled",
    dormName: "Evergreen Dormitory",
    paymentMethod: "GCash",
    amountPaid: 0,
    email: "mark.lee@example.com",
    contact: "09xx xxx xxxx"
  },
  {
    id: "RSV-004",
    roomNo: "101",
    name: "Lara Bautista",
    leasePeriod: "Jan 2026 - Dec 2026",
    paymentStatus: "Confirmed",
    dormName: "North Gate Dorm",
    paymentMethod: "GCash",
    amountPaid: 13500,
    referenceNo: "GC-2026-0002",
    email: "lara.bautista@example.com",
    contact: "09xx xxx xxxx"
  },
  {
    id: "RSV-005",
    roomNo: "202",
    name: "Miguel Cruz",
    leasePeriod: "May 2026 - Apr 2027",
    paymentStatus: "Pending",
    dormName: "Cagayan Residences",
    paymentMethod: "Cash",
    amountPaid: 0,
    email: "miguel.cruz@example.com",
    contact: "09xx xxx xxxx"
  },
  {
    id: "RSV-006",
    roomNo: "305",
    name: "Carlos Reyes",
    leasePeriod: "Jun 2026 - May 2027",
    paymentStatus: "Confirmed",
    dormName: "Evergreen Dormitory",
    paymentMethod: "GCash",
    amountPaid: 12000,
    referenceNo: "GC-2026-0003",
    email: "carlos.reyes@example.com",
    contact: "09xx xxx xxxx"
  }
];

function ReservationStatusBadge({ status }: { status: ReservationStatus }) {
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

export default function LandlordReservationsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<ReservationStatus | "all">("all");
  const [reservationsData, setReservationsData] =
    useState<Reservation[]>(reservations);
  const [selectedReservation, setSelectedReservation] =
    useState<Reservation | null>(null);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [showApproveDialog, setShowApproveDialog] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const [approvePaymentStatus, setApprovePaymentStatus] =
    useState<ReservationStatus>("Pending");
  const [approvePaymentMethod, setApprovePaymentMethod] = useState("GCash");
  const [approveReferenceNo, setApproveReferenceNo] = useState("");
  const [approveProof, setApproveProof] = useState("");
  const [approveEmailContact, setApproveEmailContact] = useState("");

  const filteredReservations = useMemo(
    () =>
      reservationsData.filter((res) => {
        const matchesSearch =
          search.trim().length === 0 ||
          res.name.toLowerCase().includes(search.toLowerCase()) ||
          res.roomNo.toLowerCase().includes(search.toLowerCase()) ||
          res.id.toLowerCase().includes(search.toLowerCase());
        const matchesStatus =
          statusFilter === "all" || res.paymentStatus === statusFilter;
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
          <h1 className="text-2xl font-semibold tracking-tight">
            Reservations
          </h1>
          <p className="text-sm text-muted-foreground">
            Review and manage incoming room reservation requests.
          </p>
        </div>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <Card
            key={card.label}
            className="border border-gray-300 bg-white shadow-sm"
          >
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
              <CardTitle className="text-xs font-medium text-muted-foreground">
                {card.label}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-end justify-between pt-0">
              <p className="text-2xl font-semibold tracking-tight">
                {card.value}
              </p>
              <Badge
                variant={card.badgeVariant as any}
                className="text-[0.7rem]"
              >
                {card.badge}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="border border-gray-300 bg-white">
        <CardHeader className="pb-3 border-b bg-muted/40">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <CardTitle className="text-sm font-semibold text-slate-800">
                Reservations
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Reservation list with payment confirmation status.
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
                      : (e.target.value as ReservationStatus)
                  )
                }
              >
                <option value="all">All statuses</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending</option>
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
                <TableHead>Room No.</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Lease Period</TableHead>
                <TableHead>Payment Status</TableHead>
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
                  <TableCell className="text-xs text-slate-700">
                    {res.roomNo}
                  </TableCell>
                  <TableCell className="text-sm font-medium text-slate-800">
                    {res.name}
                  </TableCell>
                  <TableCell className="text-xs text-slate-700">
                    {res.leasePeriod}
                  </TableCell>
                  <TableCell>
                    <ReservationStatusBadge status={res.paymentStatus} />
                  </TableCell>
                  <TableCell className="pr-4">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2 text-[0.7rem] flex items-center gap-1 border-sky-400 text-sky-600 hover:bg-sky-50 hover:text-sky-600"
                        onClick={() => {
                          setSelectedReservation(res);
                          setShowDetailsDialog(true);
                        }}
                      >
                        <Eye className="h-3 w-3" />
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        className="h-7 px-2 text-[0.7rem] flex items-center gap-1 bg-emerald-500 text-white hover:bg-emerald-600"
                        onClick={() => {
                          setSelectedReservation(res);
                          setApprovePaymentStatus(res.paymentStatus);
                          setApprovePaymentMethod(res.paymentMethod);
                          setApproveReferenceNo(res.referenceNo ?? "");
                          setApproveProof(res.proofOfPaymentUrl ?? "");
                          setApproveEmailContact(
                            `${res.email ?? ""} ${res.contact ?? ""}`.trim()
                          );
                          setShowApproveDialog(true);
                        }}
                      >
                        <Check className="h-3 w-3" />
                        Approve
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className="flex flex-col gap-2 border-t px-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.7rem] text-muted-foreground">
              Showing {from}–{to} of {filteredReservations.length} reservations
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
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (p) => (
                    <Button
                      key={p}
                      variant={p === page ? "default" : "outline"}
                      size="sm"
                      className="h-7 w-7 px-0 text-[0.7rem]"
                      onClick={() => handlePageChange(p)}
                    >
                      {p}
                    </Button>
                  )
                )}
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

      {/* View reservation details dialog */}
      {showDetailsDialog && selectedReservation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-xl border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Reservation Details
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Full information about this reservation and payment status.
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
                  {selectedReservation.name}
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Reservation ID:{" "}
                  <span className="font-mono">{selectedReservation.id}</span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Dorm / Room:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedReservation.dormName} – Room{" "}
                    {selectedReservation.roomNo}
                  </span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Lease Period:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedReservation.leasePeriod}
                  </span>
                </p>
                {selectedReservation.email && (
                  <p className="text-[0.7rem] text-muted-foreground">
                    Email:{" "}
                    <span className="font-medium text-slate-900">
                      {selectedReservation.email}
                    </span>
                  </p>
                )}
                {selectedReservation.contact && (
                  <p className="text-[0.7rem] text-muted-foreground">
                    Contact:{" "}
                    <span className="font-medium text-slate-900">
                      {selectedReservation.contact}
                    </span>
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-[0.75rem] font-semibold text-slate-900">
                  Payment
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Status:{" "}
                  <ReservationStatusBadge
                    status={selectedReservation.paymentStatus}
                  />
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Method:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedReservation.paymentMethod}
                  </span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Amount Paid:{" "}
                  <span className="font-semibold text-slate-900">
                    ₱{selectedReservation.amountPaid.toLocaleString()}
                  </span>
                </p>
                {selectedReservation.referenceNo && (
                  <p className="text-[0.7rem] text-muted-foreground">
                    Reference No.:{" "}
                    <span className="font-medium text-slate-900">
                      {selectedReservation.referenceNo}
                    </span>
                  </p>
                )}
              </div>

              {selectedReservation.proofOfPaymentUrl && (
                <div className="space-y-1">
                  <p className="text-[0.75rem] font-semibold text-slate-900">
                    Proof of Payment
                  </p>
                  <div className="h-32 w-full max-w-xs overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                    <img
                      src={selectedReservation.proofOfPaymentUrl}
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

      {/* Approve reservation dialog (Reservation Details form) */}
      {showApproveDialog && selectedReservation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-2xl border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Reservation Details
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Review the reservation information before confirming payment.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowApproveDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <div className="grid gap-2 md:grid-cols-[120px,1fr] items-center">
                <span className="text-[0.7rem] text-slate-700">Name</span>
                <Input
                  value={selectedReservation.name}
                  readOnly
                  className="h-8 text-xs bg-muted"
                />
                <span className="text-[0.7rem] text-slate-700">
                  Dorm / Room
                </span>
                <Input
                  value={`${selectedReservation.dormName} – Room ${selectedReservation.roomNo}`}
                  readOnly
                  className="h-8 text-xs bg-muted"
                />
                <span className="text-[0.7rem] text-slate-700">
                  Lease Period
                </span>
                <Input
                  value={selectedReservation.leasePeriod}
                  readOnly
                  className="h-8 text-xs bg-muted"
                />
                <span className="text-[0.7rem] text-slate-700">
                  Payment Status
                </span>
                <Input
                  value={approvePaymentStatus}
                  readOnly
                  className="h-8 text-xs bg-muted"
                />
                <span className="text-[0.7rem] text-slate-700">
                  Payment Method
                </span>
                <div className="flex gap-2">
                  <Input
                    value={approvePaymentMethod}
                    readOnly
                    className="h-8 text-xs bg-muted"
                  />
                  <span className="self-center text-[0.7rem] text-slate-700">
                    Reference No.
                  </span>
                  <Input
                    value={approveReferenceNo}
                    onChange={(e) => setApproveReferenceNo(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <span className="text-[0.7rem] text-slate-700">
                  Proof of payment
                </span>
                <Input
                  value={approveProof}
                  onChange={(e) => setApproveProof(e.target.value)}
                  className="h-8 text-xs"
                  placeholder="Link or reference to payment screenshot"
                />
                <span className="text-[0.7rem] text-slate-700">
                  Email/Contact No.
                </span>
                <Input
                  value={approveEmailContact}
                  onChange={(e) => setApproveEmailContact(e.target.value)}
                  className="h-8 text-xs"
                  placeholder="student@example.com / 09xx xxx xxxx"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowApproveDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    setShowApproveDialog(false);
                    setShowConfirmDialog(true);
                  }}
                >
                  Confirm Payment
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    // Placeholder for notify student
                    setShowApproveDialog(false);
                  }}
                >
                  Notify Student
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Confirm payment dialog */}
      {showConfirmDialog && selectedReservation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-lg border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Confirm Payment?
                  </CardTitle>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowConfirmDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <p className="text-[0.75rem] text-slate-800">
                You are about to confirm the payment for this reservation.
              </p>
              <div className="space-y-1 text-[0.75rem]">
                <p>
                  <span className="font-semibold">Student:</span>{" "}
                  {selectedReservation.name}
                </p>
                <p>
                  <span className="font-semibold">Dorm / Room:</span>{" "}
                  {selectedReservation.dormName} – Room{" "}
                  {selectedReservation.roomNo}
                </p>
                <p>
                  <span className="font-semibold">Amount Paid:</span>{" "}
                  ₱{selectedReservation.amountPaid.toLocaleString()}
                </p>
                <p>
                  <span className="font-semibold">Payment Method:</span>{" "}
                  {selectedReservation.paymentMethod}
                </p>
              </div>
              <div className="space-y-1 text-[0.75rem]">
                <p className="font-semibold">Once confirmed:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>The reservation will be marked as CONFIRMED.</li>
                  <li>The room will be reserved for the student.</li>
                  <li>The student will receive a notification.</li>
                </ul>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowConfirmDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    setReservationsData((prev) =>
                      prev.map((res) =>
                        res.id === selectedReservation.id
                          ? { ...res, paymentStatus: "Confirmed" }
                          : res
                      )
                    );
                    setShowConfirmDialog(false);
                  }}
                >
                  Confirm
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

