/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import { useMemo, useState, FormEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";

type Cottage = {
  id: string;
  name: string;
  capacity: string;
  price: number;
  image: string;
  description: string;
  amenities: string[];
};

const cottages: Cottage[] = [
  {
    id: "A",
    name: "Cottage A",
    capacity: "Good for 20 people",
    price: 1500,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&h=400&fit=crop",
    description: "Spacious cottage with pool view, ideal for large groups and family gatherings. Includes a private patio and direct access to resort amenities.",
    amenities: ["Pool view", "Private patio", "Air conditioning", "Kitchenette"],
  },
  {
    id: "B",
    name: "Cottage B",
    capacity: "Good for 15 people",
    price: 950,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    description: "Cozy garden cottage surrounded by greenery. Perfect for medium-sized groups looking for a peaceful stay.",
    amenities: ["Garden view", "Outdoor seating", "Wi-Fi", "BBQ area"],
  },
  {
    id: "C",
    name: "Cottage C",
    capacity: "Good for 10 people",
    price: 500,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
    description: "Compact and affordable cottage for smaller groups. All essentials included for a comfortable stay.",
    amenities: ["Standard amenities", "Wi-Fi", "Parking"],
  },
];

type DialogStep = "details" | "form" | "confirmation";

export default function CottagePage() {
  const [checkInDate, setCheckInDate] = useState("2026-02-27");
  const [checkOutDate, setCheckOutDate] = useState("2026-02-27");
  const [guests, setGuests] = useState("10");
  const [cottageType, setCottageType] = useState("any");
  const [selectedCottage, setSelectedCottage] = useState<Cottage | null>(null);
  const [dialogStep, setDialogStep] = useState<DialogStep | null>(null);

  const [formCottageId, setFormCottageId] = useState("");
  const [timeCheckIn, setTimeCheckIn] = useState("");
  const [timeCheckOut, setTimeCheckOut] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");
  const [numGuests, setNumGuests] = useState("10");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const filteredCottages = useMemo(
    () =>
      cottageType === "any"
        ? cottages
        : cottages.filter((c) => c.id.toLowerCase() === cottageType.toLowerCase()),
    [cottageType]
  );

  const openDetailsDialog = (cottage: Cottage) => {
    setSelectedCottage(cottage);
    setDialogStep("details");
  };

  const openFormDialog = () => {
    if (selectedCottage) {
      setFormCottageId(selectedCottage.id);
      setTimeCheckIn("");
      setTimeCheckOut("");
      setSpecialRequest("");
      setNumGuests(guests);
      setDialogStep("form");
    }
  };

  const closeDialog = () => {
    setDialogStep(null);
    setSelectedCottage(null);
  };

  const handleSubmitBooking = (e: FormEvent) => {
    e.preventDefault();
    setDialogStep("confirmation");
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-md font-semibold tracking-tight">Book New Cottages</h1>
        <p className="text-sm text-muted-foreground">
          Book a cottage for your stay at Fontana Blue Resort.
        </p>
      </div>

      <div className="border border-gray-300 bg-white">
        <CardContent className="pt-2">
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="space-y-1.5">
              <Label className="text-xs">Check-in Date</Label>
              <Input
                type="date"
                className="h-9"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Check-out Date</Label>
              <Input
                type="date"
                className="h-9"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Guests</Label>
              <select
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              >
                {[1, 2, 4, 6, 8, 10, 12, 15, 20].map((n) => (
                  <option key={n} value={n}>{n} People</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Cottage Type</Label>
              <select
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                value={cottageType}
                onChange={(e) => setCottageType(e.target.value)}
              >
                <option value="any">Any Type</option>
                <option value="a">Cottage A</option>
                <option value="b">Cottage B</option>
                <option value="c">Cottage C</option>
              </select>
            </div>
          </div>
        </CardContent>
      </div>

      <section>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCottages.map((cottage) => (
            <Card
              key={cottage.id}
              className="flex flex-col overflow-hidden shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-muted">
                <img
                  src={cottage.image}
                  alt={cottage.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader className="space-y-1 p-4 pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <CardTitle className="text-base">{cottage.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">{cottage.capacity}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold text-primary">
                    P {cottage.price.toLocaleString()}
                    <span className="text-xs font-normal text-muted-foreground"> / stay</span>
                  </p>
                </div>
                <p className="text-xs text-foreground/90 line-clamp-2">
                  {cottage.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cottage.amenities.slice(0, 2).map((a) => (
                    <span
                      key={a}
                      className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="mt-auto p-4 pt-0">
                <Button className="h-9 w-full rounded-sm bg-green-500 hover:bg-green-600 text-white" size="sm" onClick={() => openDetailsDialog(cottage)}>
                  Book Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Dialog 1: Cottage details */}
      {dialogStep === "details" && selectedCottage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto flex flex-col">
            <CardHeader className="space-y-1 shrink-0 pb-3">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{selectedCottage.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{selectedCottage.capacity}</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-full hover:bg-muted"
                  onClick={closeDialog}
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-foreground pt-1">{selectedCottage.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {selectedCottage.amenities.map((a) => (
                  <span key={a} className="rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    {a}
                  </span>
                ))}
              </div>
              <p className="text-md font-semibold text-primary pt-2">
                P {selectedCottage.price.toLocaleString()} / stay
              </p>
              <p className="text-xs text-muted-foreground">
                Check-in: {checkInDate} · Check-out: {checkOutDate} · {guests} People
              </p>
            </CardHeader>
            <CardContent className="flex gap-2 pt-0">
              <Button className="flex-1" onClick={openFormDialog}>
                Book Now
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Dialog 2: Booking form */}
      {dialogStep === "form" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-xl max-h-[85vh] overflow-y-auto shadow-xl">
            <CardHeader className="border-b p-3 pb-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <CardTitle className="text-base">Booking Details</CardTitle>
                  <p className="text-xs text-muted-foreground">Fill in your reservation details.</p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 shrink-0 rounded-full hover:bg-muted"
                  onClick={closeDialog}
                  aria-label="Close"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardHeader>
            <form onSubmit={handleSubmitBooking}>
            <CardContent className="space-y-3 p-3 pt-3">

<div className="grid grid-cols-2 gap-3">
  <div className="space-y-1">
    <Label className="text-xs">Select a cottage</Label>
    <select
      required
      className="h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs"
      value={formCottageId}
      onChange={(e) => setFormCottageId(e.target.value)}
    >
      {cottages.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name} – {c.capacity} (P {c.price.toLocaleString()})
        </option>
      ))}
    </select>
  </div>

  <div className="space-y-1">
    <Label className="text-xs">Number of Guests</Label>
    <select
      required
      className="h-8 w-full rounded-md border border-input bg-background px-2.5 text-xs"
      value={numGuests}
      onChange={(e) => setNumGuests(e.target.value)}
    >
      {[1, 2, 4, 6, 8, 10, 12, 15, 20].map((n) => (
        <option key={n} value={n}>
          {n} People
        </option>
      ))}
    </select>
  </div>
</div>

<div className="grid grid-cols-2 gap-3">
  <div className="space-y-1">
    <Label className="text-xs">Time Check In</Label>
    <Input
      type="time"
      required
      className="h-8 text-sm"
      value={timeCheckIn}
      onChange={(e) => setTimeCheckIn(e.target.value)}
    />
  </div>

  <div className="space-y-1">
    <Label className="text-xs">Time Check Out</Label>
    <Input
      type="time"
      required
      className="h-8 text-sm"
      value={timeCheckOut}
      onChange={(e) => setTimeCheckOut(e.target.value)}
    />
  </div>
</div>

<div className="grid grid-cols-2 gap-3">
  <div className="space-y-1">
    <Label className="text-xs">Full Name</Label>
    <Input
      required
      placeholder="Your full name"
      className="h-8 text-sm"
      value={fullName}
      onChange={(e) => setFullName(e.target.value)}
    />
  </div>

  <div className="space-y-1">
    <Label className="text-xs">Phone Number</Label>
    <Input
      required
      type="tel"
      placeholder="09XX XXX XXXX"
      className="h-8 text-sm"
      value={phone}
      onChange={(e) => setPhone(e.target.value)}
    />
  </div>
</div>

<div className="space-y-1">
  <Label className="text-xs">Email Address</Label>
  <Input
    required
    type="email"
    placeholder="you@example.com"
    className="h-8 text-sm"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</div>

<div className="space-y-1">
  <Label className="text-xs">Special Request (Optional)</Label>
  <Textarea
    placeholder="Any special requests..."
    className="min-h-[60px] resize-none text-sm py-2"
    value={specialRequest}
    onChange={(e) => setSpecialRequest(e.target.value)}
  />
</div>

<div className="flex gap-2 pt-1">
  <Button
    type="button"
    variant="outline"
    size="sm"
    className="flex-1 h-8 text-xs"
    onClick={() => setDialogStep("details")}
  >
    Cancel
  </Button>
  <Button type="submit" size="sm" className="flex-1 h-8 text-xs">
    Submit
  </Button>
</div>

</CardContent>
            </form>
          </Card>
        </div>
      )}

      {/* Dialog 3: Confirmation */}
      {dialogStep === "confirmation" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <Card className="w-full max-w-md shadow-xl">
            <CardHeader className="p-3 pb-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <CardTitle className="text-base">Booking Confirmed</CardTitle>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Your reservation has been submitted. You will receive a confirmation email shortly.
                  </p>
                </div>
                <Button type="button" variant="ghost" size="icon" className="h-7 w-7 shrink-0 rounded-full hover:bg-muted" onClick={closeDialog} aria-label="Close">
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-3 pt-0">
              <Button size="sm" className="h-8 w-full text-xs" onClick={closeDialog}>
                OK
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
