"use client";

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
import { Building2, CalendarClock, Wallet, Plus, Eye } from "lucide-react";

const STATS = {
  cottages: 12,
  activeReservations: 8,
  pendingPayments: 3
};

const recentBookings = [
  { id: "RSV-014", cottage: "Cottage A – Pool View", guest: "Maria Santos", date: "Mar 29, 2026", status: "Confirmed" as const },
  { id: "RSV-015", cottage: "Ocean View Cottage", guest: "Juan Cruz", date: "Mar 30, 2026", status: "Pending" as const },
  { id: "RSV-016", cottage: "Family Cottage – Garden", guest: "Ana Reyes", date: "Apr 2, 2026", status: "Confirmed" as const }
];

function StatusBadge({ status }: { status: "Confirmed" | "Pending" }) {
  return (
    <Badge
      className={
        status === "Confirmed"
          ? "rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
          : "rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800"
      }
      variant="outline"
    >
      {status}
    </Badge>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-md font-semibold tracking-tight">Admin Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Overview of cottages, reservations, and payments.
          </p>
        </div>
        <Button
          asChild
          className="shrink-0 bg-green-600 text-white hover:bg-green-700"
        >
          <Link href="/admin/cottages" className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Cottage
          </Link>
        </Button>
      </div>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 bg-white px-4 py-3 pb-2 text-foreground">
            <CardTitle className="text-sm font-medium">Manage Cottage</CardTitle>
            <Building2 className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{STATS.cottages}</p>
              <p className="text-right text-xs text-muted-foreground">Listed cottages</p>
            </div>
          </CardContent>
        </div>
        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 bg-white px-4 py-3 pb-2 text-foreground">
            <CardTitle className="text-sm font-medium">Active Reservations</CardTitle>
            <CalendarClock className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{STATS.activeReservations}</p>
              <p className="text-right text-xs text-muted-foreground">Upcoming & ongoing</p>
            </div>
          </CardContent>
        </div>
        <div className="border border-gray-200 bg-white shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 border-b-0 bg-white px-4 py-3 pb-2 text-foreground">
            <CardTitle className="text-sm font-medium">Pending Payments</CardTitle>
            <Wallet className="h-4 w-4" />
          </CardHeader>
          <CardContent className="px-4 py-3 pt-1">
            <div className="flex items-center justify-between gap-3">
              <p className="text-2xl font-bold">{STATS.pendingPayments}</p>
              <p className="text-right text-xs text-muted-foreground">Awaiting verification</p>
            </div>
          </CardContent>
        </div>
      </section>

      <div className="border border-border bg-card">
        <CardHeader className="border-b bg-muted/40 pb-3">
          <CardTitle className="text-base font-semibold">Recent reservations</CardTitle>
          <p className="text-xs text-muted-foreground">Latest bookings across all guests.</p>
        </CardHeader>
        <CardContent className="pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Cottage</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentBookings.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{row.id}</TableCell>
                  <TableCell className="font-medium">{row.cottage}</TableCell>
                  <TableCell className="text-sm">{row.guest}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{row.date}</TableCell>
                  <TableCell>
                    <StatusBadge status={row.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8 gap-1.5 rounded-sm px-3 text-xs"
                      asChild
                    >
                      <Link href={`/admin/reservations`}>
                        <Eye className="h-3.5 w-3.5" />
                        View
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </div>
    </div>
  );
}
