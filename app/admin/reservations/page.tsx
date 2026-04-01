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
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Pencil, Trash2, Plus } from "lucide-react";

type ReservationStatus = "Pending" | "Confirmed" | "Cancelled";
type PaymentStatus = "Paid" | "Unpaid" | "Refunded";
type ReservationRecord = {
  id: string;
  cottage: string;
  guest: string;
  date: string;
  payment: PaymentStatus;
  status: ReservationStatus;
};

const ROWS_PER_PAGE = 5;

const initialReservations: ReservationRecord[] = [
  { id: "RSV-001", cottage: "Cottage A - Pool View", guest: "Maria Santos", date: "Mar 20-22, 2026", payment: "Paid", status: "Confirmed" },
  { id: "RSV-002", cottage: "Cottage B - Garden", guest: "Juan Cruz", date: "Apr 5-7, 2026", payment: "Unpaid", status: "Pending" },
  { id: "RSV-003", cottage: "Ocean View Cottage", guest: "Lee Tan", date: "Mar 28, 2026", payment: "Paid", status: "Confirmed" },
  { id: "RSV-004", cottage: "VIP Cottage", guest: "Ana Reyes", date: "Apr 10-12, 2026", payment: "Unpaid", status: "Pending" },
  { id: "RSV-005", cottage: "Family Cottage", guest: "Pedro Gomez", date: "Jan 15-17, 2026", payment: "Refunded", status: "Cancelled" }
];

const COTTAGE_OPTIONS = [
  "Cottage A - Pool View",
  "Cottage B - Garden",
  "Ocean View Cottage",
  "VIP Cottage",
  "Family Cottage"
];

type ReservationForm = {
  id: string;
  cottage: string;
  guests: string;
  date: string;
  payment: PaymentStatus;
  status: ReservationStatus;
};

function StatusBadge({ status }: { status: ReservationStatus }) {
  const classes =
    status === "Confirmed"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
      : status === "Pending"
        ? "border-amber-200 bg-amber-50 text-amber-800"
        : "border-red-200 bg-red-50 text-red-800";
  return (
    <Badge variant="outline" className={`rounded-full px-3 py-1 text-xs font-medium ${classes}`}>
      {status}
    </Badge>
  );
}

export default function AdminReservationsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [reservations, setReservations] = useState<ReservationRecord[]>(initialReservations);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editTargetId, setEditTargetId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ReservationRecord | null>(null);
  const [form, setForm] = useState<ReservationForm>({
    id: "",
    cottage: COTTAGE_OPTIONS[0],
    guests: "",
    date: "",
    payment: "Unpaid",
    status: "Pending"
  });

  const resetForm = () => {
    setForm({
      id: "",
      cottage: COTTAGE_OPTIONS[0],
      guests: "",
      date: "",
      payment: "Unpaid",
      status: "Pending"
    });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return reservations.filter(
      (r) =>
        q.length === 0 ||
        r.id.toLowerCase().includes(q) ||
        r.cottage.toLowerCase().includes(q) ||
        r.guest.toLowerCase().includes(q)
    );
  }, [search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ROWS_PER_PAGE));
  const rows = filtered.slice((page - 1) * ROWS_PER_PAGE, page * ROWS_PER_PAGE);

  const openAddDialog = () => {
    resetForm();
    setIsAddOpen(true);
  };

  const openEditDialog = (reservation: ReservationRecord) => {
    setEditTargetId(reservation.id);
    setForm({
      id: reservation.id,
      cottage: reservation.cottage,
      guests: "",
      date: reservation.date,
      payment: reservation.payment,
      status: reservation.status
    });
    setIsEditOpen(true);
  };

  const openDeleteDialog = (reservation: ReservationRecord) => {
    setDeleteTarget(reservation);
    setIsDeleteOpen(true);
  };

  const handleAddReservation = () => {
    if (!form.id.trim()) return;
    const next: ReservationRecord = {
      id: form.id.trim(),
      cottage: form.cottage,
      guest: form.guests.trim() ? `${form.guests.trim()} guests` : "Walk-in guest",
      date: form.date || "TBD",
      payment: form.payment,
      status: form.status
    };
    setReservations((prev) => [next, ...prev]);
    setIsAddOpen(false);
    resetForm();
    setPage(1);
  };

  const handleUpdateReservation = () => {
    if (!editTargetId) return;
    setReservations((prev) =>
      prev.map((item) =>
        item.id === editTargetId
          ? {
              ...item,
              id: form.id.trim() || item.id,
              cottage: form.cottage,
              guest: form.guests.trim() ? `${form.guests.trim()} guests` : item.guest,
              date: form.date || item.date,
              payment: form.payment,
              status: form.status
            }
          : item
      )
    );
    setIsEditOpen(false);
    setEditTargetId(null);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setReservations((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setIsDeleteOpen(false);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-md font-semibold tracking-tight">Reservation</h1>
          <p className="text-xs text-muted-foreground">
            View and manage all guest reservations.
          </p>
        </div>
        <Button
          type="button"
          size="sm"
          className="w-fit bg-green-600 text-white hover:bg-green-700"
          onClick={openAddDialog}
        >
          <Plus className="mr-1.5 h-3.5 w-3.5" />
          Add Reservation
        </Button>
      </div>

      <div className="border border-border bg-card">
        <CardHeader className="flex flex-col gap-3 border-b bg-muted/40 pb-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <CardTitle className="text-base font-semibold">All reservations</CardTitle>
            <p className="text-xs text-muted-foreground">Search by ID, cottage, or guest name.</p>
          </div>
          <Input
            placeholder="Search..."
            className="h-9 w-full text-sm sm:w-56"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </CardHeader>
        <CardContent className="pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Cottage</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Dates</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{r.id}</TableCell>
                  <TableCell className="font-medium">{r.cottage}</TableCell>
                  <TableCell className="text-sm">{r.guest}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{r.date}</TableCell>
                  <TableCell className="text-sm">{r.payment}</TableCell>
                  <TableCell>
                    <StatusBadge status={r.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-8 gap-1.5 rounded-sm px-3 text-xs"
                        onClick={() => openEditDialog(r)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="destructive"
                        className="h-8 gap-1.5 rounded-sm px-3 text-xs"
                        onClick={() => openDeleteDialog(r)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filtered.length > ROWS_PER_PAGE && (
            <div className="mt-4 flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="h-8" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                  Previous
                </Button>
                <Button variant="outline" size="sm" className="h-8" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                  Next
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="max-w-lg gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Add Reservation</DialogTitle>
            <DialogDescription>Enter reservation details.</DialogDescription>
          </DialogHeader>
          <ReservationFormFields form={form} setForm={setForm} />
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="button" className="bg-green-600 text-white hover:bg-green-700" onClick={handleAddReservation}>
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-lg gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Edit Reservation</DialogTitle>
            <DialogDescription>Update reservation details.</DialogDescription>
          </DialogHeader>
          <ReservationFormFields form={form} setForm={setForm} />
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>
              Cancel
            </Button>
            <Button type="button" className="bg-green-600 text-white hover:bg-green-700" onClick={handleUpdateReservation}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isDeleteOpen}
        onOpenChange={(open) => {
          setIsDeleteOpen(open);
          if (!open) setDeleteTarget(null);
        }}
      >
        <DialogContent className="max-w-sm gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Delete Reservation</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-medium text-foreground">
                {deleteTarget?.id ?? "this reservation"}
              </span>
              ?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsDeleteOpen(false);
                setDeleteTarget(null);
              }}
            >
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ReservationFormFields({
  form,
  setForm
}: {
  form: ReservationForm;
  setForm: React.Dispatch<React.SetStateAction<ReservationForm>>;
}) {
  return (
    <div className="grid gap-2.5">
      <div className="space-y-1">
        <Label className="text-xs">Booking ID</Label>
        <Input
          className="h-9 text-sm"
          value={form.id}
          onChange={(e) => setForm((prev) => ({ ...prev, id: e.target.value }))}
          placeholder="RSV-006"
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Select Cottage</Label>
        <select
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={form.cottage}
          onChange={(e) => setForm((prev) => ({ ...prev, cottage: e.target.value }))}
        >
          {COTTAGE_OPTIONS.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Number of Guests</Label>
        <Input
          className="h-9 text-sm"
          type="number"
          value={form.guests}
          onChange={(e) => setForm((prev) => ({ ...prev, guests: e.target.value }))}
          placeholder="10"
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Reservation Date</Label>
        <Input
          className="h-9 text-sm"
          type="date"
          value={form.date}
          onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
        />
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Payment Status</Label>
        <select
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={form.payment}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, payment: e.target.value as PaymentStatus }))
          }
        >
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Refunded">Refunded</option>
        </select>
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Status</Label>
        <select
          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
          value={form.status}
          onChange={(e) =>
            setForm((prev) => ({ ...prev, status: e.target.value as ReservationStatus }))
          }
        >
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>
    </div>
  );
}
