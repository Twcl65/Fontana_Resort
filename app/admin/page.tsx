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
import { Eye } from "lucide-react";

type RoomStatus = "Occupied" | "Available" | "Maintenance";
type PaymentStatus = "Up to Date" | "Overdue" | "Pending";

const summaryCards = [
  {
    label: "Dorms Owned",
    value: "4",
    badge: "Owned",
    badgeVariant: "secondary"
  },
  {
    label: "Payments Received (This Month)",
    value: "₱128,500",
    badge: "This month",
    badgeVariant: "success"
  },
  {
    label: "Reservations",
    value: "9",
    badge: "Active",
    badgeVariant: "warning"
  },
  {
    label: "Accreditation Status",
    value: "3 Accredited\n1 Pending",
    badge: "Accreditation",
    badgeVariant: "muted"
  }
];

const rooms: {
  id: string;
  roomNo: string;
  capacity: number;
  rate: string;
  status: RoomStatus;
}[] = [
  { id: "R-101", roomNo: "101", capacity: 4, rate: "₱4,500", status: "Occupied" },
  { id: "R-102", roomNo: "102", capacity: 4, rate: "₱4,500", status: "Available" },
  { id: "R-201", roomNo: "201", capacity: 6, rate: "₱5,200", status: "Occupied" },
  { id: "R-202", roomNo: "202", capacity: 6, rate: "₱5,200", status: "Maintenance" }
];

const recentActivity = [
  {
    id: 1,
    time: "Today, 3:45 PM",
    description: "Payment received from Room 201 (₱5,200)"
  },
  {
    id: 2,
    time: "Today, 11:20 AM",
    description: "New reservation for Room 102 by Juan Dela Cruz"
  },
  {
    id: 3,
    time: "Yesterday",
    description: "Inspection scheduled for Cagayan Residences"
  },
  {
    id: 4,
    time: "2 days ago",
    description: "Lease renewal approved for Room 305"
  },
  {
    id: 5,
    time: "3 days ago",
    description: "New maintenance request opened for Room 202"
  },
  {
    id: 6,
    time: "Last week",
    description: "Reservation cancelled for Room 104"
  },
  {
    id: 7,
    time: "Last week",
    description: "Late payment reminder sent to Room 301"
  },
  {
    id: 8,
    time: "2 weeks ago",
    description: "New dorm listing submitted for accreditation review"
  }
];

const tenants: {
  id: string;
  roomNo: string;
  name: string;
  leasePeriod: string;
  paymentStatus: PaymentStatus;
}[] = [
  {
    id: "T-001",
    roomNo: "101",
    name: "Juan Dela Cruz",
    leasePeriod: "Jan 2026 - Dec 2026",
    paymentStatus: "Up to Date"
  },
  {
    id: "T-002",
    roomNo: "201",
    name: "Maria Santos",
    leasePeriod: "Feb 2026 - Jan 2027",
    paymentStatus: "Overdue"
  },
  {
    id: "T-003",
    roomNo: "305",
    name: "Carlos Reyes",
    leasePeriod: "Sep 2025 - Aug 2026",
    paymentStatus: "Pending"
  }
];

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

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const colorClasses =
    status === "Up to Date"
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

export default function LandlordDashboardPage() {
  const [roomFilter, setRoomFilter] = useState<RoomStatus | "all">("all");
  const [selectedTenant, setSelectedTenant] =
    useState<(typeof tenants)[number] | null>(null);
  const [showTenantDialog, setShowTenantDialog] = useState(false);

  const filteredRooms = useMemo(
    () =>
      rooms.filter(
        (room) => roomFilter === "all" || room.status === roomFilter
      ),
    [roomFilter]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Landlord Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Snapshot of occupancy, reservations, payments, and tenant activity.
          </p>
        </div>
      </div>

      {/* Left: 4 summary cards stacked above Rooms; Right: tall Recent Activity */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,2.1fr)_minmax(0,1.2fr)]">
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {summaryCards.map((card) => (
              <Card
                key={card.label}
                className="border border-gray-300 bg-white shadow-sm"
              >
                <CardHeader className="pb-1 flex flex-row items-center justify-between">
                  <CardTitle className="text-xs font-medium text-muted-foreground">
                    {card.label}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex items-end justify-between pt-0">
                  <p className="text-xl font-semibold tracking-tight whitespace-pre-line leading-tight">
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
          </div>

          <Card className="border border-gray-300 bg-white">
            <CardHeader className="pb-3 border-b bg-muted/40">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <CardTitle className="text-sm font-semibold text-slate-800">
                    Rooms
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Overview of room capacity, rates, and occupancy.
                  </p>
                </div>
                <div>
                  <select
                    className="h-8 rounded-md border border-gray-300 bg-white px-2 text-xs"
                    value={roomFilter}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setRoomFilter(
                        e.target.value === "all"
                          ? "all"
                          : (e.target.value as RoomStatus)
                      )
                    }
                  >
                    <option value="all">All statuses</option>
                    <option value="Occupied">Occupied</option>
                    <option value="Available">Available</option>
                    <option value="Maintenance">Maintenance</option>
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
                    <TableHead>Capacity</TableHead>
                    <TableHead>Rate</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRooms.map((room) => (
                    <TableRow key={room.id}>
                      <TableCell className="text-xs font-mono text-slate-500">
                        {room.id}
                      </TableCell>
                      <TableCell className="text-sm font-medium text-slate-800">
                        {room.roomNo}
                      </TableCell>
                      <TableCell className="text-xs text-slate-700">
                        {room.capacity}
                      </TableCell>
                      <TableCell className="text-xs text-slate-700">
                        {room.rate}
                      </TableCell>
                      <TableCell>
                        <RoomStatusBadge status={room.status} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>

        <Card className="border border-gray-300 bg-white">
          <CardHeader className="pb-3 border-b bg-muted/40">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold text-slate-800">
                Recent Activity
              </CardTitle>
              <Button
                variant="outline"
                size="sm"
                className="h-7 px-2 text-[0.7rem]"
              >
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 pt-3">
            <ul className="space-y-2 text-xs text-slate-700">
              {recentActivity.map((item) => (
                <li
                  key={item.id}
                  className="rounded-md border border-slate-100 bg-slate-50 px-3 py-2"
                >
                  <p className="font-medium text-slate-800">
                    {item.description}
                  </p>
                  <p className="text-[0.7rem] text-muted-foreground">
                    {item.time}
                  </p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-gray-300 bg-white">
        <CardHeader className="pb-3 border-b bg-muted/40">
          <CardTitle className="text-sm font-semibold text-slate-800">
            Tenants
          </CardTitle>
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
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tenants.map((tenant) => (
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
                    <div className="flex justify-end">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-7 px-2 text-[0.7rem] flex items-center gap-1 border-sky-400 text-sky-600 hover:bg-sky-50 hover:text-sky-600"
                        onClick={() => {
                          setSelectedTenant(tenant);
                          setShowTenantDialog(true);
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
        </CardContent>
      </Card>
      {showTenantDialog && selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-md border border-gray-300 bg-white">
            <CardHeader className="pb-2 border-b bg-muted/40">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle className="text-base font-semibold text-slate-900">
                    Tenant Overview
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    Snapshot of this tenant&apos;s room and payment status.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-7 px-2 text-[0.7rem]"
                  onClick={() => setShowTenantDialog(false)}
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
                  Room No.:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedTenant.roomNo}
                  </span>
                </p>
                <p className="text-[0.7rem] text-muted-foreground">
                  Lease Period:{" "}
                  <span className="font-medium text-slate-900">
                    {selectedTenant.leasePeriod}
                  </span>
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[0.75rem] font-semibold text-slate-900">
                  Payment Status
                </p>
                <PaymentStatusBadge status={selectedTenant.paymentStatus} />
              </div>

              <div className="rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[0.7rem] text-slate-700">
                <p>
                  For detailed tenant management (editing contact details,
                  payments, and leases), use the{" "}
                  <span className="font-semibold">Tenants</span> and{" "}
                  <span className="font-semibold">Payments</span> pages in the
                  sidebar. This dialog is intended as a quick dashboard view.
                </p>
              </div>

              <div className="flex justify-end pt-1">
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowTenantDialog(false)}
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