"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/components/ui/utils";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** March 2026 starts on Sunday — 31 days + 4 trailing blanks in a 5×7 grid */
const SLOTS: (number | null)[] = [
  ...Array.from({ length: 31 }, (_, i) => i + 1),
  null,
  null,
  null,
  null
];

const booked = new Set([5, 12, 19, 26]);
const pending = new Set([8, 15, 22, 29]);

export default function AdminCalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-md font-semibold tracking-tight">Availability Calendar</h1>
        <p className="text-xs text-muted-foreground">
          Overview of cottage availability: green available, red booked, yellow pending.
        </p>
      </div>

      <div className="border border-gray-200 bg-white shadow-sm">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b bg-muted/40 py-3">
          <div>
            <CardTitle className="text-sm font-semibold">March 2026</CardTitle>
            <p className="text-xs text-muted-foreground">All cottages · consolidated view</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="h-4 w-4 rounded-md border border-emerald-300 bg-emerald-200" />
              Available
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-4 w-4 rounded-md border border-red-300 bg-red-200" />
              Booked
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-4 w-4 rounded-md border border-amber-300 bg-amber-200" />
              Pending
            </span>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[0.65rem] font-medium text-muted-foreground">
            {DAYS.map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {SLOTS.map((day, idx) => {
              if (day == null) {
                return <div key={`e-${idx}`} className="aspect-square rounded-md bg-muted/30" />;
              }
              const isBooked = booked.has(day);
              const isPending = pending.has(day);
              return (
                <div
                  key={day}
                  className={cn(
                    "flex aspect-square items-center justify-center rounded-md border text-xs font-medium",
                    isBooked
                      ? "border-red-200 bg-red-100 text-red-900"
                      : isPending
                        ? "border-amber-200 bg-amber-100 text-amber-900"
                        : "border-emerald-200 bg-emerald-100 text-emerald-900"
                  )}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </CardContent>
      </div>
    </div>
  );
}
