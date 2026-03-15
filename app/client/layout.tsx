 "use client";

import { ReactNode } from "react";
import { RoleShell, RoleIcons } from "@/components/layouts/role-shell";

export default function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <RoleShell
      roleLabel="client"
      sidebarItems={[
        { label: "Dashboard", href: "/client", icon: RoleIcons.dashboard },
        { label: "Book New Cottage", href: "/client/cottage", icon: RoleIcons.dorms },
        { label: "My Reservations", href: "/client/reservations", icon: RoleIcons.reservations },
        { label: "Booking History", href: "/client/history", icon: RoleIcons.payments },
        { label: "Payments", href: "/client/payments", icon: RoleIcons.announcements },
        { label: "Messages", href: "/client/messages", icon: RoleIcons.messages },
        { label: "Settings", href: "/client/settings", icon: RoleIcons.settings },
        { label: "Feedback", href: "/client/feedback", icon: RoleIcons.feedback }
      ]}
    >
      {children}
    </RoleShell>
  );
}

