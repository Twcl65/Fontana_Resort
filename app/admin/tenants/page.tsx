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
import { PenSquare, Eye, UserPlus } from "lucide-react";

type PaymentStatus = "Paid" | "Pending";

const summaryCards = [
  {
    label: "Total Tenants",
    value: "24",
    badge: "Active",
    badgeVariant: "secondary" as const
  },
  {
    label: "Active Leases",
    value: "18",
    badge: "In contract",
    badgeVariant: "success" as const
  },
  {
    label: "Paid Payments",
    value: "16",
    badge: "Paid",
    badgeVariant: "success" as const
  },
  {
    label: "Pending Payments",
    value: "8",
    badge: "Pending",
    badgeVariant: "warning" as const
  }
];

type Tenant = {
  id: string;
  roomNo: string;
  name: string;
  leasePeriod: string;
  paymentStatus: PaymentStatus;
  email?: string;
  contact?: string;
};

const roomTenants: Tenant[] = [
  {
    id: "T-001",
    roomNo: "101",
    name: "Juan Dela Cruz",
    leasePeriod: "Jan 2026 - Dec 2026",
    paymentStatus: "Paid"
  },
  {
    id: "T-002",
    roomNo: "102",
    name: "Maria Santos",
    leasePeriod: "Feb 2026 - Jan 2027",
    paymentStatus: "Pending"
  },
  {
    id: "T-003",
    roomNo: "201",
    name: "Carlos Reyes",
    leasePeriod: "Sep 2025 - Aug 2026",
    paymentStatus: "Paid"
  },
  {
    id: "T-004",
    roomNo: "202",
    name: "Ana Villanueva",
    leasePeriod: "Mar 2026 - Feb 2027",
    paymentStatus: "Paid"
  },
  {
    id: "T-005",
    roomNo: "301",
    name: "Miguel Cruz",
    leasePeriod: "Nov 2025 - Oct 2026",
    paymentStatus: "Pending"
  },
  {
    id: "T-006",
    roomNo: "302",
    name: "Lara Bautista",
    leasePeriod: "Dec 2025 - Nov 2026",
    paymentStatus: "Paid"
  }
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

export default function LandlordRoomsPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] =
    useState<PaymentStatus | "all">("all");
  const [tenantsData, setTenantsData] =
    useState<typeof roomTenants>(roomTenants);
  const [selectedTenant, setSelectedTenant] =
    useState<Tenant | null>(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDetailsDialog, setShowDetailsDialog] = useState(false);
  const [editName, setEditName] = useState("");
  const [editLeasePeriod, setEditLeasePeriod] = useState("");
  const [editPaymentStatus, setEditPaymentStatus] =
    useState<PaymentStatus>("Paid");
  const [editEmail, setEditEmail] = useState("");
  const [editContact, setEditContact] = useState("");

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [addDormName] = useState("North Gate Dorm");
  const [addRoomNo, setAddRoomNo] = useState("");
  const [addName, setAddName] = useState("");
  const [addEmail, setAddEmail] = useState("");
  const [addContact, setAddContact] = useState("");
  const [addStartDate, setAddStartDate] = useState("");
  const [addEndDate, setAddEndDate] = useState("");
  const [addPaymentStatus, setAddPaymentStatus] =
    useState<PaymentStatus>("Paid");
  const [addRemarks, setAddRemarks] = useState("");

  const filteredTenants = useMemo(
    () =>
      tenantsData.filter((tenant) => {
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
            Tenants
          </h1>
          <p className="text-sm text-muted-foreground">
            Track tenant details and payment status.
          </p>
        </div>
        <div className="flex justify-end">
          <Button
            type="button"
            size="sm"
            className="h-8 px-3 text-xs font-medium flex items-center gap-1 bg-emerald-500 text-white hover:bg-emerald-600"
            onClick={() => setShowAddDialog(true)}
          >
            <UserPlus className="h-3 w-3" />
            Add Tenant
          </Button>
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
              <select
                className="h-8 w-full rounded-md border border-gray-300 bg-white px-2 text-xs sm:w-40"
                value={paymentFilter}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setPaymentFilter(
                    e.target.value === "all"
                      ? "all"
                      : (e.target.value as PaymentStatus)
                  )
                }
              >
                <option value="all">All payments</option>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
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
              {paginatedTenants.map((tenant) => (
                <TableRow key={tenant.id}>
                  <TableCell className="text-xs font-mono text-slate-500">
                    {tenant.id}
                  </TableCell>
                  <TableCell className="text-xs text-slate-700">
                    {tenant.roomNo}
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
                          setSelectedTenant(tenant);
                          setEditName(tenant.name);
                          setEditLeasePeriod(tenant.leasePeriod);
                          setEditPaymentStatus(tenant.paymentStatus);
                          setEditEmail(tenant.email ?? "");
                          setEditContact(tenant.contact ?? "");
                          setShowEditDialog(true);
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

      {/* Edit tenant dialog */}
      {showEditDialog && selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Edit Tenant
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Update the tenant name, contact details, lease period, or payment status.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowEditDialog(false)}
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
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="h-8 text-xs"
                />
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Contact No.
                  </label>
                  <Input
                    value={editContact}
                    onChange={(e) => setEditContact(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Lease Period
                </label>
                <Input
                  value={editLeasePeriod}
                  onChange={(e) => setEditLeasePeriod(e.target.value)}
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
                  value={editPaymentStatus}
                  onChange={(e) =>
                    setEditPaymentStatus(e.target.value as PaymentStatus)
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
                  onClick={() => setShowEditDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    setTenantsData((prev) =>
                      prev.map((t) =>
                        t.id === selectedTenant.id
                          ? {
                              ...t,
                              name: editName,
                              leasePeriod: editLeasePeriod,
                              paymentStatus: editPaymentStatus,
                              email: editEmail || undefined,
                              contact: editContact || undefined
                            }
                          : t
                      )
                    );
                    setShowEditDialog(false);
                  }}
                >
                  Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* View details dialog */}
      {showDetailsDialog && selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Tenant Details
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Overview of this tenant&apos;s room and payment status.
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
                  {selectedTenant.name}
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Tenant ID:{" "}
                  <span className="font-mono">{selectedTenant.id}</span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Room:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedTenant.roomNo}
                  </span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Lease period:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedTenant.leasePeriod}
                  </span>
                </p>
                {selectedTenant.email && (
                  <p className="text-[0.7rem] text-muted-foreground">
                    Email:{" "}
                    <span className="font-medium text-slate-900">
                      {selectedTenant.email}
                    </span>
                  </p>
                )}
                {selectedTenant.contact && (
                  <p className="text-[0.7rem] text-muted-foreground">
                    Contact:{" "}
                    <span className="font-medium text-slate-900">
                      {selectedTenant.contact}
                    </span>
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <p className="text-[0.75rem] font-semibold text-slate-900">
                  Payment Status
                </p>
                <PaymentStatusBadge status={selectedTenant.paymentStatus} />
              </div>

              <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[0.7rem] text-slate-700">
                <p>
                  Use the <span className="font-semibold">Edit</span> button in
                  the table if you need to adjust the lease or payment status.
                  For more detailed room settings, go to the{" "}
                  <span className="font-semibold">Rooms</span> page.
                </p>
              </div>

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

      {/* Add tenant dialog */}
      {showAddDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-lg border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Add Tenant
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Create a new tenant record for one of your rooms.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowAddDialog(false)}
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
                    value={addDormName}
                    disabled
                    className="h-8 text-xs bg-muted"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Room No.
                  </label>
                  <Input
                    value={addRoomNo}
                    onChange={(e) => setAddRoomNo(e.target.value)}
                    className="h-8 text-xs"
                    placeholder="e.g. 101"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Tenant Name
                </label>
                <Input
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  className="h-8 text-xs"
                />
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Email Address
                  </label>
                  <Input
                    type="email"
                    value={addEmail}
                    onChange={(e) => setAddEmail(e.target.value)}
                    className="h-8 text-xs"
                    placeholder="student@example.com"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Contact No.
                  </label>
                  <Input
                    value={addContact}
                    onChange={(e) => setAddContact(e.target.value)}
                    className="h-8 text-xs"
                    placeholder="09xx xxx xxxx"
                  />
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Lease Start Date
                  </label>
                  <Input
                    type="date"
                    value={addStartDate}
                    onChange={(e) => setAddStartDate(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[0.75rem] font-medium text-slate-800">
                    Lease End Date
                  </label>
                  <Input
                    type="date"
                    value={addEndDate}
                    onChange={(e) => setAddEndDate(e.target.value)}
                    className="h-8 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Payment Status
                </label>
                <select
                  className="h-8 w-full rounded-md border border-gray-300 bg-white px-2 text-xs"
                  value={addPaymentStatus}
                  onChange={(e) =>
                    setAddPaymentStatus(e.target.value as PaymentStatus)
                  }
                >
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[0.75rem] font-medium text-slate-800">
                  Remarks
                </label>
                <Input
                  value={addRemarks}
                  onChange={(e) => setAddRemarks(e.target.value)}
                  className="h-8 text-xs"
                  placeholder="Optional notes about this tenant or lease"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowAddDialog(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  disabled={
                    !addRoomNo.trim() ||
                    !addName.trim() ||
                    !addStartDate ||
                    !addEndDate
                  }
                  onClick={() => {
                    const newId = `T-${(tenantsData.length + 1)
                      .toString()
                      .padStart(3, "0")}`;
                    const leasePeriod =
                      addStartDate && addEndDate
                        ? `${addStartDate} - ${addEndDate}`
                        : "";
                    setTenantsData((prev) => [
                      ...prev,
                      {
                        id: newId,
                        roomNo: addRoomNo.trim(),
                        name: addName.trim() || "New Tenant",
                        leasePeriod: leasePeriod || "N/A",
                        paymentStatus: addPaymentStatus,
                        email: addEmail.trim() || undefined,
                        contact: addContact.trim() || undefined
                      }
                    ]);
                    setAddRoomNo("");
                    setAddName("");
                    setAddEmail("");
                    setAddContact("");
                    setAddStartDate("");
                    setAddEndDate("");
                    setAddPaymentStatus("Paid");
                    setAddRemarks("");
                    setShowAddDialog(false);
                  }}
                >
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

