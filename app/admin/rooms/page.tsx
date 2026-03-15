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
import { Textarea } from "@/components/ui/textarea";
import { PenSquare, Eye, Settings } from "lucide-react";

type PaymentStatus = "Paid" | "Pending";
type RoomStatus = "Occupied" | "Available" | "Maintenance";

type Room = {
  id: string;
  roomNo: string;
  capacity: number;
  rate: number;
  status: RoomStatus;
  remarks?: string;
};

const summaryCards = [
  {
    label: "Total Rooms",
    value: "6",
    badge: "Rooms",
    badgeVariant: "secondary" as const
  },
  {
    label: "Occupied",
    value: "3",
    badge: "In use",
    badgeVariant: "success" as const
  },
  {
    label: "Available",
    value: "2",
    badge: "Vacant",
    badgeVariant: "success" as const
  },
  {
    label: "Maintenance",
    value: "1",
    badge: "Under maintenance",
    badgeVariant: "warning" as const
  }
];

const roomTenants: {
  id: string;
  roomNo: string;
  name: string;
  leasePeriod: string;
  paymentStatus: PaymentStatus;
  status: RoomStatus;
}[] = [
  {
    id: "T-001",
    roomNo: "101",
    name: "Juan Dela Cruz",
    leasePeriod: "Jan 2026 - Dec 2026",
    paymentStatus: "Paid",
    status: "Occupied"
  },
  {
    id: "T-002",
    roomNo: "102",
    name: "Maria Santos",
    leasePeriod: "Feb 2026 - Jan 2027",
    paymentStatus: "Pending",
    status: "Available"
  },
  {
    id: "T-003",
    roomNo: "201",
    name: "Carlos Reyes",
    leasePeriod: "Sep 2025 - Aug 2026",
    paymentStatus: "Paid",
    status: "Occupied"
  },
  {
    id: "T-004",
    roomNo: "202",
    name: "Ana Villanueva",
    leasePeriod: "Mar 2026 - Feb 2027",
    paymentStatus: "Paid",
    status: "Maintenance"
  },
  {
    id: "T-005",
    roomNo: "301",
    name: "Miguel Cruz",
    leasePeriod: "Nov 2025 - Oct 2026",
    paymentStatus: "Pending",
    status: "Available"
  },
  {
    id: "T-006",
    roomNo: "302",
    name: "Lara Bautista",
    leasePeriod: "Dec 2025 - Nov 2026",
    paymentStatus: "Paid",
    status: "Occupied"
  }
];

const initialRooms: Room[] = [
  { id: "RM-101", roomNo: "101", capacity: 4, rate: 4500, status: "Occupied" },
  { id: "RM-102", roomNo: "102", capacity: 4, rate: 3800, status: "Available" },
  { id: "RM-201", roomNo: "201", capacity: 3, rate: 4200, status: "Occupied" },
  { id: "RM-202", roomNo: "202", capacity: 2, rate: 4000, status: "Maintenance" },
  { id: "RM-301", roomNo: "301", capacity: 2, rate: 3800, status: "Available" },
  { id: "RM-302", roomNo: "302", capacity: 3, rate: 4300, status: "Occupied" }
];

const ROWS_PER_PAGE = 5;

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const colorClasses =
    status === "Paid"
      ? "bg-emerald-100 text-emerald-800"
      : "bg-amber-100 text-amber-800";

  return (
    <Badge
      className={`${colorClasses} rounded-full px-3 py-1 text-xs font-medium`}
      variant="outline"
    >
      {status === "Paid" ? "Paid" : "Pending"}
    </Badge>
  );
}

function RoomStatusBadge({ status }: { status: RoomStatus }) {
  const colorClasses =
    status === "Occupied"
      ? "bg-emerald-100 text-emerald-800"
      : status === "Available"
        ? "bg-blue-100 text-blue-800"
        : "bg-amber-100 text-amber-800";

  return (
    <Badge
      className={`${colorClasses} rounded-full px-3 py-1 text-xs font-medium`}
      variant="outline"
    >
      {status}
    </Badge>
  );
}

export default function LandlordRoomsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] =
    useState<PaymentStatus | "all">("all");
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [manageMenuOpen, setManageMenuOpen] = useState(false);

  const [showAddRoomDialog, setShowAddRoomDialog] = useState(false);
  const [newRoomNo, setNewRoomNo] = useState("");
  const [newRoomCapacity, setNewRoomCapacity] = useState("4");
  const [newRoomRate, setNewRoomRate] = useState("4000");
  const [newRoomRemarks, setNewRoomRemarks] = useState("");

  const [showUpdateAvailabilityDialog, setShowUpdateAvailabilityDialog] =
    useState(false);
  const [roomToEdit, setRoomToEdit] = useState<Room | null>(null);
  const [editRoomStatus, setEditRoomStatus] =
    useState<RoomStatus>("Available");
  const [showEditRoomDialog, setShowEditRoomDialog] = useState(false);

  const [showPostListingDialog, setShowPostListingDialog] = useState(false);
  const [listingDormName] = useState("North Gate Dorm");
  const [listingLocation, setListingLocation] = useState("");
  const [listingRoomId, setListingRoomId] = useState("");
  const [listingCapacity, setListingCapacity] = useState("");
  const [listingRate, setListingRate] = useState("");
  const [listingStatus, setListingStatus] = useState<RoomStatus | "">("");
  const [listingDescription, setListingDescription] = useState("");
  const [listingImagesInfo, setListingImagesInfo] = useState<string[]>([]);

  const [selectedTenant, setSelectedTenant] =
    useState<(typeof roomTenants)[number] | null>(null);
  const [showTenantEditDialog, setShowTenantEditDialog] = useState(false);
  const [showTenantDetailsDialog, setShowTenantDetailsDialog] = useState(false);
  const [editTenantName, setEditTenantName] = useState("");
  const [editTenantLeasePeriod, setEditTenantLeasePeriod] = useState("");
  const [editTenantPaymentStatus, setEditTenantPaymentStatus] =
    useState<PaymentStatus>("Paid");

  const filteredTenants = useMemo(
    () =>
      roomTenants.filter((tenant) => {
        const matchesSearch =
          search.trim().length === 0 ||
          tenant.name.toLowerCase().includes(search.toLowerCase()) ||
          tenant.roomNo.toLowerCase().includes(search.toLowerCase());
        const matchesPayment =
          paymentFilter === "all" ||
          tenant.paymentStatus === paymentFilter;
        return matchesSearch && matchesPayment;
      }),
    [search, paymentFilter]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTenants.length / ROWS_PER_PAGE)
  );

  const paginatedTenants = useMemo(() => {
    const start = (page - 1) * ROWS_PER_PAGE;
    const end = start + ROWS_PER_PAGE;
    return filteredTenants.slice(start, end);
  }, [filteredTenants, page]);

  const from =
    filteredTenants.length === 0 ? 0 : (page - 1) * ROWS_PER_PAGE + 1;
  const to =
    filteredTenants.length === 0
      ? 0
      : Math.min(page * ROWS_PER_PAGE, filteredTenants.length);

  const handlePageChange = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Rooms
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage room assignments, leases, and payment status.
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
                Rooms
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Current tenants, lease periods, and payment status.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Input
                placeholder="Search room or tenant..."
                className="h-8 w-full bg-muted text-xs sm:w-56"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="relative">
                <Button
                  size="sm"
                  type="button"
                  onClick={() => setManageMenuOpen((prev) => !prev)}
                  className="h-8 bg-emerald-500 px-3 text-xs font-medium text-white hover:bg-emerald-600 flex items-center gap-1"
                >
                  <Settings className="h-3 w-3" />
                  Manage Rooms
                </Button>
                {manageMenuOpen && (
                  <div className="absolute right-0 z-20 mt-1 w-40 rounded-md border border-slate-200 bg-white py-1 text-xs shadow-md">
                    <button
                      type="button"
                      className="block w-full px-3 py-1.5 text-left hover:bg-slate-50"
                      onClick={() => {
                        setManageMenuOpen(false);
                        setShowAddRoomDialog(true);
                      }}
                    >
                      Add Room
                    </button>
                    <button
                      type="button"
                      className="block w-full px-3 py-1.5 text-left hover:bg-slate-50"
                      onClick={() => {
                        setManageMenuOpen(false);
                        setShowUpdateAvailabilityDialog(true);
                      }}
                    >
                      Update Availability
                    </button>
                    <button
                      type="button"
                      className="block w-full px-3 py-1.5 text-left hover:bg-slate-50"
                      onClick={() => {
                        setManageMenuOpen(false);
                        setShowPostListingDialog(true);
                      }}
                    >
                      Post Listing
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Room No.</TableHead>
                  <TableHead>Status</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Lease Period</TableHead>
                <TableHead>Payment Status</TableHead>
                <TableHead className="text-right pr-4 font-semibold text-slate-600">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedTenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell className="text-xs font-mono text-slate-500">
                    {tenant.id}
                  </TableCell>
                  <TableCell className="text-xs text-slate-700">
                    {tenant.roomNo}
                  </TableCell>
                  <TableCell>
                    <RoomStatusBadge status={tenant.status} />
                  </TableCell>
                  <TableCell className="text-sm font-medium text-slate-800">
                    {tenant.name}
                  </TableCell>
                  <TableCell className="text-xs text-slate-700">
                    {tenant.leasePeriod}
                  </TableCell>
                  <TableCell>
                    <PaymentStatusBadge status={tenant.paymentStatus} />
                  </TableCell>
                  <TableCell className="pr-4">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="h-7 px-2 text-[0.7rem] flex items-center gap-1"
                        onClick={() => {
                          const room = rooms.find(
                            (r) => r.roomNo === tenant.roomNo
                          );
                          if (!room) return;
                          setRoomToEdit(room);
                          setEditRoomStatus(room.status);
                          setShowEditRoomDialog(true);
                        }}
                      >
                        <PenSquare className="h-3 w-3" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2 text-[0.7rem] flex items-center gap-1 border-sky-400 text-sky-600 hover:bg-sky-50 hover:text-sky-600"
                        onClick={() => {
                          setSelectedTenant(tenant);
                          setShowTenantDetailsDialog(true);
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
              Showing {from}–{to} of {roomTenants.length} rooms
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

      {/* Add Room dialog */}
      {showAddRoomDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Add Room
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Create a new room entry for your dorm.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowAddRoomDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Dorm Name
                </label>
                <Input
                  value={listingDormName}
                  disabled
                  className="h-8 text-xs bg-muted"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Room No.
                </label>
                <Input
                  value={newRoomNo}
                  onChange={(e) => setNewRoomNo(e.target.value)}
                  className="h-8 text-xs"
                  placeholder="e.g. 101"
                />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Capacity
                  </label>
                  <Input
                    type="number"
                    min={1}
                    value={newRoomCapacity}
                    onChange={(e) => setNewRoomCapacity(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Rate (₱ / month)
                  </label>
                  <Input
                    type="number"
                    min={1000}
                    value={newRoomRate}
                    onChange={(e) => setNewRoomRate(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Remarks
                </label>
                <Textarea
                  value={newRoomRemarks}
                  onChange={(e) => setNewRoomRemarks(e.target.value)}
                  className="min-h-[70px] text-xs"
                  placeholder="Optional notes about this room..."
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowAddRoomDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  disabled={newRoomNo.trim().length === 0}
                  onClick={() => {
                    setRooms((prev) => [
                      ...prev,
                      {
                        id: `RM-${newRoomNo}`,
                        roomNo: newRoomNo.trim(),
                        capacity: Number(newRoomCapacity) || 1,
                        rate: Number(newRoomRate) || 0,
                        status: "Available",
                        remarks: newRoomRemarks.trim() || undefined
                      }
                    ]);
                    setNewRoomNo("");
                    setNewRoomCapacity("4");
                    setNewRoomRate("4000");
                    setNewRoomRemarks("");
                    setShowAddRoomDialog(false);
                  }}
                >
                  Add Room
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Update availability dialog */}
      {showUpdateAvailabilityDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-3xl border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Update Room Availability
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    View all rooms and update their availability status.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowUpdateAvailabilityDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <Table bordered={false}>
                <TableHeader>
                  <TableRow>
                    <TableHead>Room No.</TableHead>
                    <TableHead>Capacity</TableHead>
                    <TableHead>Rate (₱)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right pr-4">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rooms.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell className="text-xs text-slate-700">
                        {room.roomNo}
                      </TableCell>
                      <TableCell className="text-xs text-slate-700">
                        {room.capacity}
                      </TableCell>
                      <TableCell className="text-xs text-slate-700">
                        ₱{room.rate.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <RoomStatusBadge status={room.status} />
                      </TableCell>
                      <TableCell className="pr-4 text-right">
                        <Button
                          type="button"
                          size="sm"
                          variant="destructive"
                          className="h-7 px-2 text-[0.7rem] flex items-center gap-1"
                          onClick={() => {
                            setRoomToEdit(room);
                            setEditRoomStatus(room.status);
                            setShowEditRoomDialog(true);
                          }}
                        >
                          <PenSquare className="h-3 w-3" />
                          Edit
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

            </CardContent>
          </Card>
        </div>
      )}

      {/* Edit single room dialog */}
      {showEditRoomDialog && roomToEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Edit Room {roomToEdit.roomNo}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Update capacity, rate, or availability status.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowEditRoomDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <div className="grid gap-3 md:grid-cols-3">
                <div className="space-y-1">
                  <label className="text-[0.7rem] font-medium text-slate-800">
                    Capacity
                  </label>
                  <Input
                    type="number"
                    min={1}
                    value={roomToEdit.capacity}
                    onChange={(e) =>
                      setRoomToEdit({
                        ...roomToEdit,
                        capacity: Number(e.target.value) || 1
                      })
                    }
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.7rem] font-medium text-slate-800">
                    Rate (₱ / month)
                  </label>
                  <Input
                    type="number"
                    min={1000}
                    value={roomToEdit.rate}
                    onChange={(e) =>
                      setRoomToEdit({
                        ...roomToEdit,
                        rate: Number(e.target.value) || 0
                      })
                    }
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.7rem] font-medium text-slate-800">
                    Status
                  </label>
                  <select
                    className="h-8 w-full rounded-md border border-gray-300 bg-white px-2 text-xs"
                    value={editRoomStatus}
                    onChange={(e) =>
                      setEditRoomStatus(e.target.value as RoomStatus)
                    }
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowEditRoomDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    if (!roomToEdit) return;
                    setRooms((prev) =>
                      prev.map((room) =>
                        room.id === roomToEdit.id
                          ? { ...roomToEdit, status: editRoomStatus }
                          : room
                      )
                    );
                    setShowEditRoomDialog(false);
                    setRoomToEdit(null);
                  }}
                >
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Post listing dialog */}
      {showPostListingDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-2xl border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Post Listing
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Publish an available room for students to see.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowPostListingDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Dorm Name
                  </label>
                  <Input
                    value={listingDormName}
                    disabled
                    className="h-8 text-xs bg-muted"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Location
                  </label>
                  <Input
                    value={listingLocation}
                    onChange={(e) => setListingLocation(e.target.value)}
                    placeholder="e.g. Near USTP main gate"
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Room No.
                  </label>
                  <select
                    className="h-8 w-full rounded-md border border-gray-300 bg-white px-2 text-xs"
                    value={listingRoomId}
                    onChange={(e) => {
                      const value = e.target.value;
                      setListingRoomId(value);
                      const room = rooms.find((r) => r.id === value);
                      if (room) {
                        setListingCapacity(String(room.capacity));
                        setListingRate(String(room.rate));
                        setListingStatus(room.status);
                      } else {
                        setListingCapacity("");
                        setListingRate("");
                        setListingStatus("");
                      }
                    }}
                  >
                    <option value="">Select available room</option>
                    {rooms
                      .filter((room) => room.status === "Available")
                      .map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.roomNo}
                        </option>
                      ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Capacity / Rate / Status
                  </label>
                  <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[0.7rem]">
                    <p>
                      Capacity:{" "}
                      <span className="font-semibold">
                        {listingCapacity || "—"}
                      </span>
                    </p>
                    <p>
                      Rate:{" "}
                      <span className="font-semibold">
                        {listingRate
                          ? `₱${Number(listingRate).toLocaleString()} / month`
                          : "—"}
                      </span>
                    </p>
                    <p>
                      Status:{" "}
                      <span className="font-semibold">
                        {listingStatus || "—"}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Description
                </label>
                <Textarea
                  value={listingDescription}
                  onChange={(e) => setListingDescription(e.target.value)}
                  className="min-h-[80px] text-xs"
                  placeholder="Describe the room, nearby landmarks, and house rules..."
                />
              </div>

              <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Room Photos (up to 4)
                </label>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  className="h-8 cursor-pointer text-xs"
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? []).slice(0, 4);
                    setListingImagesInfo(files.map((file) => file.name));
                  }}
                />
                <p className="text-[0.65rem] text-muted-foreground">
                  You can attach up to 4 room photos. Larger uploads are only
                  for demo and are not persisted.
                </p>
                {listingImagesInfo.length > 0 && (
                  <ul className="mt-1 list-disc pl-4 text-[0.65rem] text-slate-700">
                    {listingImagesInfo.map((name) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                )}
              </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Accreditation & Safety
                  </label>
                  <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[0.7rem]">
                    <p>
                      Accreditation:{" "}
                      <span className="font-semibold text-emerald-700">
                        Complied
                      </span>
                    </p>
                    <p>
                      Safety compliance:{" "}
                      <span className="font-semibold text-emerald-700">
                        Complied
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowPostListingDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  disabled={
                    !listingRoomId || !listingLocation || !listingDescription
                  }
                  onClick={() => {
                    // Placeholder for posting listing
                    setShowPostListingDialog(false);
                    setListingLocation("");
                    setListingRoomId("");
                    setListingCapacity("");
                    setListingRate("");
                    setListingStatus("");
                    setListingDescription("");
                    setListingImagesInfo([]);
                  }}
                >
                  Post Listing
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tenant edit dialog */}
      {showTenantEditDialog && selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Edit Tenant / Lease
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Update basic information for this room reservation.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowTenantEditDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Room No.
                </label>
                <Input
                  value={selectedTenant.roomNo}
                  disabled
                  className="h-8 text-xs bg-muted"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Tenant Name
                </label>
                <Input
                  value={editTenantName}
                  onChange={(e) => setEditTenantName(e.target.value)}
                  className="h-8 text-xs"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Lease Period
                </label>
                <Input
                  value={editTenantLeasePeriod}
                  onChange={(e) => setEditTenantLeasePeriod(e.target.value)}
                  className="h-8 text-xs"
                  placeholder="e.g. Jan 2026 - Dec 2026"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Payment Status
                </label>
                <select
                  className="h-8 w-full rounded-md border border-gray-300 bg-white px-2 text-xs"
                  value={editTenantPaymentStatus}
                  onChange={(e) =>
                    setEditTenantPaymentStatus(
                      e.target.value as PaymentStatus
                    )
                  }
                >
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowTenantEditDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    // Update local tenant data (demo only)
                    const updated = roomTenants.map((tenant) =>
                      tenant.id === selectedTenant.id
                        ? {
                            ...tenant,
                            name: editTenantName,
                            leasePeriod: editTenantLeasePeriod,
                            paymentStatus: editTenantPaymentStatus
                          }
                        : tenant
                    );
                    // In a real app we would store tenants in state; here it's a demo update.
                    setShowTenantEditDialog(false);
                  }}
                >
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tenant view details dialog */}
      {showTenantDetailsDialog && selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Room & Tenant Details
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Quick overview of this room, tenant, and payment status.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowTenantDetailsDialog(false)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 pt-3 text-xs text-slate-800">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-900">
                  Room {selectedTenant.roomNo}
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Tenant:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedTenant.name}
                  </span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Lease period:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedTenant.leasePeriod}
                  </span>
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[0.75rem] font-semibold text-slate-900">
                  Status
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-[0.7rem] text-muted-foreground">
                    Room:
                  </span>
                  <RoomStatusBadge status={selectedTenant.status} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[0.7rem] text-muted-foreground">
                    Payment:
                  </span>
                  <PaymentStatusBadge status={selectedTenant.paymentStatus} />
                </div>
              </div>

              <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[0.7rem] text-slate-700">
                <p>
                  Use the <span className="font-semibold">Edit</span> button in
                  the table if you need to adjust the lease period or payment
                  status. Availability for this room can be managed from the{" "}
                  <span className="font-semibold">Update Availability</span>{" "}
                  action in the Manage Rooms menu.
                </p>
              </div>

              <div className="flex justify-end pt-1">
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowTenantDetailsDialog(false)}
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

