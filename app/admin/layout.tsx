"use client";

import { ReactNode } from "react";
import { RoleShell, RoleIcons } from "@/components/layouts/role-shell";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RoleShell
      roleLabel="Admin"
      sidebarItems={[
        { label: "Dashboard", href: "/admin", icon: RoleIcons.dashboard },
        { label: "Manage Cottage", href: "/admin/cottages", icon: RoleIcons.cottage },
        { label: "Reservation", href: "/admin/reservations", icon: RoleIcons.reservations },
        { label: "User Management", href: "/admin/users", icon: RoleIcons.users },
        { label: "Payments", href: "/admin/payments", icon: RoleIcons.payments },
        {
          label: "Availability Calendar",
          href: "/admin/calendar",
          icon: RoleIcons.calendar
        },
        { label: "Message", href: "/admin/messages", icon: RoleIcons.messages },
        { label: "Settings", href: "/admin/settings", icon: RoleIcons.settings },
        { label: "Reviews", href: "/admin/reviews", icon: RoleIcons.reviews }
      ]}
    >
      {children}
    </RoleShell>
  );
}
