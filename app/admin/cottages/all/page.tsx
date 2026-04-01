"use client";

import { useState } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { ArrowLeft, Eye, Image as ImageIcon } from "lucide-react";

type CottageStatus = "Available" | "Maintenance";

const cottages: {
  id: string;
  name: string;
  capacity: number;
  rateNight: string;
  amenities: string[];
  status: CottageStatus;
}[] = [
  {
    id: "CT-01",
    name: "Cottage A - Pool View",
    capacity: 20,
    rateNight: "8500",
    amenities: ["Fan", "Grill", "Tables"],
    status: "Available"
  },
  {
    id: "CT-02",
    name: "Cottage B - Garden",
    capacity: 15,
    rateNight: "7200",
    amenities: ["Fan", "Tables", "Karaoke"],
    status: "Available"
  },
  {
    id: "CT-03",
    name: "Ocean View Cottage",
    capacity: 10,
    rateNight: "9000",
    amenities: ["Fan", "Grill"],
    status: "Maintenance"
  }
];

function money(value: string) {
  const asNumber = Number(value || 0);
  return `₱${asNumber.toLocaleString()}`;
}

export default function AdminAllCottagesPage() {
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [selectedCottage, setSelectedCottage] = useState<(typeof cottages)[number] | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Button asChild variant="ghost" size="icon" className="h-8 w-8 rounded-full">
          <Link href="/admin/cottages" aria-label="Back to cottages">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-md font-semibold tracking-tight">All cottages</h1>
          <p className="text-xs text-muted-foreground">
            Table list view of all cottages.
          </p>
        </div>
      </div>

      <div className="border border-border bg-card">
        <CardHeader className="border-b bg-muted/40 pb-3">
          <CardTitle className="text-sm font-semibold">Cottage list</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Rate/Night</TableHead>
                <TableHead>Amenities</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cottages.map((cottage) => (
                <TableRow key={cottage.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{cottage.id}</TableCell>
                  <TableCell className="font-medium">{cottage.name}</TableCell>
                  <TableCell className="text-sm">{cottage.capacity} guests</TableCell>
                  <TableCell className="text-sm">{money(cottage.rateNight)}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {cottage.amenities.join(", ")}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        cottage.status === "Available"
                          ? "rounded-full border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "rounded-full border-amber-200 bg-amber-50 text-amber-800"
                      }
                    >
                      {cottage.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-8 gap-1.5 text-xs"
                      onClick={() => {
                        setSelectedCottage(cottage);
                        setIsViewOpen(true);
                      }}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </div>

      <Dialog
        open={isViewOpen}
        onOpenChange={(open) => {
          setIsViewOpen(open);
          if (!open) setSelectedCottage(null);
        }}
      >
        <DialogContent className="max-w-md gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Cottage Information</DialogTitle>
            <DialogDescription>Details for selected cottage.</DialogDescription>
          </DialogHeader>
          {selectedCottage && (
            <div className="grid gap-2.5 text-sm">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Cottage Picture</p>
                <div className="flex h-28 items-center justify-center rounded-md border border-input bg-slate-100 text-slate-500">
                  <div className="flex flex-col items-center gap-1 text-xs">
                    <ImageIcon className="h-5 w-5" />
                    <span>Preview not uploaded</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-[120px,1fr] gap-2 text-xs">
                <p className="text-muted-foreground">ID</p>
                <p className="font-medium">{selectedCottage.id}</p>
                <p className="text-muted-foreground">Name</p>
                <p className="font-medium">{selectedCottage.name}</p>
                <p className="text-muted-foreground">Capacity</p>
                <p>{selectedCottage.capacity} guests</p>
                <p className="text-muted-foreground">Rate/Night</p>
                <p>{money(selectedCottage.rateNight)}</p>
                <p className="text-muted-foreground">Amenities</p>
                <p>{selectedCottage.amenities.join(", ") || "None"}</p>
                <p className="text-muted-foreground">Status</p>
                <p>{selectedCottage.status}</p>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button type="button" onClick={() => setIsViewOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
