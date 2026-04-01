"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Pencil, Trash2, List } from "lucide-react";

type CottageStatus = "Available" | "Maintenance";
type Amenity = "Fan" | "Grill" | "Tables" | "Karaoke";

type Cottage = {
  id: string;
  name: string;
  capacity: number;
  rateNight: string;
  status: CottageStatus;
  amenities: Amenity[];
  imageUrl: string;
};

type CottageForm = {
  pictureName: string;
  name: string;
  capacity: string;
  rateNight: string;
  amenities: Amenity[];
  status: CottageStatus;
};

const initialCottages: Cottage[] = [
  {
    id: "CT-01",
    name: "Cottage A - Pool View",
    capacity: 20,
    rateNight: "8500",
    status: "Available",
    amenities: ["Fan", "Grill", "Tables"],
    imageUrl:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "CT-02",
    name: "Cottage B - Garden",
    capacity: 15,
    rateNight: "7200",
    status: "Available",
    amenities: ["Fan", "Tables", "Karaoke"],
    imageUrl:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "CT-03",
    name: "Ocean View Cottage",
    capacity: 10,
    rateNight: "9000",
    status: "Maintenance",
    amenities: ["Fan", "Grill"],
    imageUrl:
      "https://images.unsplash.com/photo-1523217582562-09d0def993a6?auto=format&fit=crop&w=1200&q=80"
  }
];

const ALL_AMENITIES: Amenity[] = ["Fan", "Grill", "Tables", "Karaoke"];

function money(value: string) {
  const asNumber = Number(value || 0);
  return `₱${asNumber.toLocaleString()}`;
}

export default function AdminCottagesPage() {
  const [cottages, setCottages] = useState<Cottage[]>(initialCottages);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Cottage | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CottageForm>({
    pictureName: "",
    name: "",
    capacity: "",
    rateNight: "",
    amenities: [],
    status: "Available"
  });

  const editingCottage = useMemo(
    () => cottages.find((c) => c.id === editingId) ?? null,
    [cottages, editingId]
  );

  const resetForm = () => {
    setForm({
      pictureName: "",
      name: "",
      capacity: "",
      rateNight: "",
      amenities: [],
      status: "Available"
    });
  };

  const openAddDialog = () => {
    resetForm();
    setIsAddOpen(true);
  };

  const openEditDialog = (cottage: Cottage) => {
    setEditingId(cottage.id);
    setForm({
      pictureName: "",
      name: cottage.name,
      capacity: String(cottage.capacity),
      rateNight: cottage.rateNight,
      amenities: cottage.amenities,
      status: cottage.status
    });
    setIsEditOpen(true);
  };

  const toggleAmenity = (amenity: Amenity) => {
    setForm((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((item) => item !== amenity)
          : [...prev.amenities, amenity]
      };
    });
  };

  const handleAddCottage = () => {
    if (!form.name.trim()) return;
    const nextId = `CT-${String(cottages.length + 1).padStart(2, "0")}`;
    const next: Cottage = {
      id: nextId,
      name: form.name.trim(),
      capacity: Number(form.capacity) || 0,
      rateNight: form.rateNight || "0",
      amenities: form.amenities,
      status: form.status,
      imageUrl:
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    };
    setCottages((prev) => [next, ...prev]);
    setIsAddOpen(false);
    resetForm();
  };

  const handleUpdateCottage = () => {
    if (!editingId) return;
    setCottages((prev) =>
      prev.map((item) =>
        item.id === editingId
          ? {
              ...item,
              name: form.name.trim() || item.name,
              capacity: Number(form.capacity) || item.capacity,
              rateNight: form.rateNight || item.rateNight,
              amenities: form.amenities,
              status: form.status
            }
          : item
      )
    );
    setIsEditOpen(false);
    setEditingId(null);
  };

  const handleDeleteCottage = (id: string) => {
    setCottages((prev) => prev.filter((item) => item.id !== id));
  };

  const openDeleteDialog = (cottage: Cottage) => {
    setDeleteTarget(cottage);
    setIsDeleteOpen(true);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    handleDeleteCottage(deleteTarget.id);
    setIsDeleteOpen(false);
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-md font-semibold tracking-tight">Manage Cottage</h1>
          <p className="text-xs text-muted-foreground">
            Add, edit, or remove cottages shown to guests.
          </p>
        </div>
        <Button
          className="shrink-0 bg-green-600 text-white hover:bg-green-700"
          size="sm"
          onClick={openAddDialog}
        >
          Add cottage
        </Button>
      </div>

      <div className="border border-border bg-card">
        <CardHeader className="flex flex-col gap-3 border-b bg-muted/40 pb-3 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-sm font-semibold">All cottages</CardTitle>
          <Button asChild size="sm" variant="outline" className="h-8 w-fit text-xs">
            <Link href="/admin/cottages/all" className="inline-flex items-center gap-1.5">
              <List className="h-3.5 w-3.5" />
              View All Cottages
            </Link>
          </Button>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cottages.map((cottage) => (
              <div key={cottage.id} className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
                <div className="flex h-40 items-center justify-center bg-slate-100 text-slate-500">
                  <img
                    src={cottage.imageUrl}
                    alt={cottage.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[0.65rem] text-muted-foreground">{cottage.id}</p>
                      <h3 className="text-sm font-semibold leading-tight">{cottage.name}</h3>
                    </div>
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
                  </div>
                  <div className="space-y-1 text-xs text-muted-foreground">
                    <p>Capacity: {cottage.capacity} guests</p>
                    <p>Rate/Night: {money(cottage.rateNight)}</p>
                    <p>Amenities: {cottage.amenities.join(", ") || "None"}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 border-t pt-3">
                    <Button
                      type="button"
                      variant="outline"
                      className="h-8 text-xs"
                      onClick={() => openEditDialog(cottage)}
                    >
                      <Pencil className="mr-1 h-3.5 w-3.5" />
                      Edit
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      className="h-8 text-xs"
                      onClick={() => openDeleteDialog(cottage)}
                    >
                      <Trash2 className="mr-1 h-3.5 w-3.5" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </div>

      <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
        <DialogContent className="max-w-lg gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Add Cottage</DialogTitle>
            <DialogDescription>
              Fill in cottage information below.
            </DialogDescription>
          </DialogHeader>
          <CottageFormFields form={form} setForm={setForm} toggleAmenity={toggleAmenity} />
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
              Cancel
            </Button>
            <Button type="button" className="bg-green-600 text-white hover:bg-green-700" onClick={handleAddCottage}>
              Add Cottage
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="max-w-lg gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Edit Cottage</DialogTitle>
            <DialogDescription>
              Update cottage information.
            </DialogDescription>
          </DialogHeader>
          <CottageFormFields form={form} setForm={setForm} toggleAmenity={toggleAmenity} />
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setIsEditOpen(false)}>
              Cancel
            </Button>
            <Button type="button" className="bg-green-600 text-white hover:bg-green-700" onClick={handleUpdateCottage}>
              Update
            </Button>
          </DialogFooter>
          {editingCottage && (
            <p className="text-[0.65rem] text-muted-foreground">Editing {editingCottage.id}</p>
          )}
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
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-medium text-foreground">
                {deleteTarget?.name ?? "this cottage"}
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
              No
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={confirmDelete}
            >
              Yes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CottageFormFields({
  form,
  setForm,
  toggleAmenity
}: {
  form: CottageForm;
  setForm: React.Dispatch<React.SetStateAction<CottageForm>>;
  toggleAmenity: (amenity: Amenity) => void;
}) {
  return (
    <div className="grid gap-2.5">
      <div className="space-y-1">
        <Label className="text-xs">Cottage Picture</Label>
        <Input
          type="file"
          accept="image/*"
          className="h-9 text-sm"
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              pictureName: e.target.files?.[0]?.name ?? ""
            }))
          }
        />
        {form.pictureName ? (
          <p className="text-[0.65rem] text-muted-foreground">Selected: {form.pictureName}</p>
        ) : null}
      </div>

      <div className="space-y-1">
        <Label className="text-xs">Name</Label>
        <Input
          className="h-9 text-sm"
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          placeholder="Cottage name"
        />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <Label className="text-xs">Capacity</Label>
          <Input
            className="h-9 text-sm"
            type="number"
            value={form.capacity}
            onChange={(e) => setForm((prev) => ({ ...prev, capacity: e.target.value }))}
            placeholder="0"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Rate/Night</Label>
          <Input
            className="h-9 text-sm"
            type="number"
            value={form.rateNight}
            onChange={(e) => setForm((prev) => ({ ...prev, rateNight: e.target.value }))}
            placeholder="0"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Amenities</Label>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {ALL_AMENITIES.map((amenity) => (
            <label
              key={amenity}
              className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-xs"
            >
              <input
                type="checkbox"
                checked={form.amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="h-3.5 w-3.5"
              />
              {amenity}
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label className="text-xs">Status</Label>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {(["Available", "Maintenance"] as CottageStatus[]).map((status) => (
            <label
              key={status}
              className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-xs"
            >
              <input
                type="radio"
                name="status"
                checked={form.status === status}
                onChange={() => setForm((prev) => ({ ...prev, status }))}
                className="h-3.5 w-3.5"
              />
              {status}
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
