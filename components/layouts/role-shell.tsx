"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import FontanaLogoDashboard from "@/components/assets/fontana_logo_dashboard.png";
import {
  LayoutDashboard,
  Users,
  Building2,
  FileText,
  Settings,
  ClipboardList,
  ShieldCheck,
  Megaphone,
  BedDouble,
  UserCircle,
  CalendarClock,
  WalletCards,
  FileBadge,
  Bell,
  Menu,
  MoreVertical,
  User as UserIcon,
  Calendar,
  Star
} from "lucide-react";
import { cn } from "@/components/ui/utils";

export type SidebarItem = {
  label: string;
  href: string;
  icon?: React.ComponentType<{ className?: string }>;
};

export type RoleShellProps = {
  roleLabel: string;
  sidebarItems: SidebarItem[];
  children: ReactNode;
};

type NotificationType = "payment" | "booking" | "reservation" | "message";

type NotificationItem = {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  time: string;
  isNew?: boolean;
};

export function RoleShell({
  roleLabel,
  sidebarItems,
  children
}: RoleShellProps) {
  const router = useRouter();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const pathname = usePathname();

  const notifications: NotificationItem[] = [
    {
      id: "1",
      type: "payment",
      title: "Payment confirmed",
      description: "Your GCash payment for booking FB-005 has been confirmed.",
      time: "2 min ago",
      isNew: true
    },
    {
      id: "2",
      type: "booking",
      title: "Booking approved",
      description: "Cottage B – Garden View is approved for Feb 28, 2026.",
      time: "1 hr ago",
      isNew: true
    },
    {
      id: "3",
      type: "message",
      title: "New message reply",
      description: "Fontana Blue Resort replied to your inquiry.",
      time: "Yesterday"
    }
  ];

  const unreadCount = notifications.filter((n) => n.isNew).length;

  const activeItem =
    sidebarItems.find((item) => {
      const segments = item.href.split("/").filter(Boolean);
      const isRootItem = segments.length === 1;
      return isRootItem
        ? pathname === item.href
        : pathname === item.href || pathname.startsWith(item.href + "/");
    }) ?? sidebarItems[0];

  return (
    <div className="min-h-screen bg-muted">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden md:flex md:w-60 lg:w-68 flex-col border-r border-border bg-white">
          <div className="relative flex h-14 w-full items-center justify-center border-b border-border bg-white p-2">
            <Image
              src={FontanaLogoDashboard}
              alt="Fontana Blue Resort"
              className="h-full w-full object-contain object-center"
              fill
              sizes="(max-width: 768px) 0, 288px"
            />
          </div>

          <nav className="flex-1 space-y-3 px-4 py-2 text-sm">
            <p className="px-0 text-[0.65rem] font-sm uppercase tracking-wide text-muted-foreground">
              Main
            </p>
            <div className="space-y-1">
              {sidebarItems.map((item) => {
                const Icon = item.icon ?? LayoutDashboard;
                const segments = item.href.split("/").filter(Boolean);
                const isRootItem = segments.length === 1;
                const isActive = isRootItem
                  ? pathname === item.href
                  : pathname === item.href ||
                    pathname.startsWith(item.href + "/");

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-3.5 py-2 text-[0.9rem] font-medium transition-colors",
                      isActive
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="border-t border-border px-4 py-3 text-[0.7rem] text-muted-foreground">
            <p>Fontana Blue Resort</p>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Global header */}
          <header className="hidden md:flex h-14 items-center justify-between border-b border-primary/20 bg-primary px-6 text-primary-foreground relative">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center"
              >
                <Menu className="h-6 w-6" />
              </button>
              <p className="text-sm font-semibold tracking-tight">
                {activeItem?.label ?? roleLabel}
              </p>
            </div>

            <div className="relative flex items-center gap-3">
              <button
                type="button"
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-primary-foreground/10"
                aria-label="Notifications"
                onClick={() => {
                  setShowNotifications((open) => !open);
                  setIsProfileOpen(false);
                }}
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-red-500 px-1 text-[0.6rem] font-semibold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-xs font-medium text-primary-foreground">Nheamae HXHVSHVS</span>
                <span className="text-[0.65rem] text-primary-foreground/80">
                  fontana.blue.user@gmail.com
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsProfileOpen((open) => !open)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-primary-foreground/10"
              >
                <MoreVertical className="h-4 w-4" />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 top-10 w-40 rounded-md border border-border bg-card text-foreground text-xs shadow-lg">
                   <button
                    type="button"
                    className="block w-full px-3 py-2 text-left hover:bg-muted"
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    className="block w-full px-3 py-2 text-left hover:bg-muted"
                  >
                    Settings
                  </button>
                  <button
                    type="button"
                    className="block w-full px-3 py-2 text-left text-destructive hover:bg-muted"
                    onClick={() => {
                      setIsProfileOpen(false);
                      router.push("/login");
                    }}
                  >
                    Sign out
                  </button>
                </div>
              )}

              {showNotifications && (
                <div className="absolute right-0 top-12 z-40 w-80 rounded-md border border-border bg-card text-foreground text-xs shadow-lg">
                  <div className="flex items-center justify-between border-b px-3 py-2">
                    <p className="text-[0.75rem] font-semibold">
                      Notifications
                    </p>
                    {unreadCount > 0 && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[0.65rem] text-primary">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  <div className="max-h-64 space-y-1 overflow-y-auto px-2 py-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="rounded-md px-2 py-2 hover:bg-muted/80 cursor-pointer"
                      >
                        <p className="text-[0.7rem] font-semibold">
                          {n.title}
                        </p>
                        <p className="mt-0.5 text-[0.7rem] text-muted-foreground">
                          {n.description}
                        </p>
                        <p className="mt-0.5 text-[0.65rem] text-muted-foreground/80">
                          {n.time}
                        </p>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <p className="px-2 py-4 text-center text-[0.7rem] text-muted-foreground">
                        You have no notifications yet.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* Mobile header */}
          <header className="flex md:hidden h-14 items-center justify-between gap-3 border-b border-primary/20 bg-primary px-4 text-primary-foreground relative">
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-8 w-8 items-center justify-center"
              >
                <Menu className="h-6 w-6" />
              </button>
              <p className="text-sm font-semibold tracking-tight">
                {activeItem?.label ?? roleLabel}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground"
                aria-label="Notifications"
                onClick={() => {
                  setShowNotifications((open) => !open);
                  setIsProfileOpen(false);
                }}
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 inline-flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-red-500 px-1 text-[0.6rem] font-semibold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsProfileOpen((open) => !open)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20 text-primary-foreground"
              >
                <UserIcon className="h-4 w-4" />
              </button>
            </div>
          </header>

          <main className="flex-1 bg-muted px-4 py-4 sm:px-6 sm:py-6 md:px-6 lg:px-8">
            <div className="max-w-6xl space-y-6">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

// Export some icons to reuse when building menus
export const RoleIcons = {
  dashboard: LayoutDashboard,
  users: Users,
  dorms: BedDouble,
  reports: FileText,
  settings: Settings,
  accreditation: ClipboardList,
  safety: ShieldCheck,
  monitoring: Building2,
  announcements: Megaphone,
  rooms: BedDouble,
  tenants: UserCircle,
  reservations: CalendarClock,
  payments: WalletCards,
  documents: FileBadge,
  bell: Bell,
  messages: Users,
  feedback: FileText,
  cottage: Building2,
  calendar: Calendar,
  reviews: Star
};

