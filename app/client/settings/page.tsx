 "use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Tab = "profile" | "password";

export default function ClientSettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-md font-semibold tracking-tight">Settings</h1>
        <p className="text-xs text-muted-foreground">
          Manage your personal information and account security.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[220px,1fr]">
        <div className="space-y-2">
          <Button
            variant={activeTab === "profile" ? "default" : "outline"}
            className="w-full justify-start"
            size="sm"
            onClick={() => setActiveTab("profile")}
          >
            Personal Info
          </Button>
          <Button
            variant={activeTab === "password" ? "default" : "outline"}
            className="w-full justify-start"
            size="sm"
            onClick={() => setActiveTab("password")}
          >
            Change Password
          </Button>
        </div>

        {activeTab === "profile" ? <ProfileForm /> : <PasswordForm />}
      </div>
    </div>
  );
}

function ProfileForm() {
  return (
    <div className="border border-gray-200 bg-white shadow-sm">
      <CardHeader className="pb-3 border-b bg-muted/40">
        <CardTitle className="text-sm font-semibold">
          Personal Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 pt-4">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
            NG
          </div>
          <div className="space-y-1 text-center sm:text-left">
            <p className="text-sm font-medium">Nheamae General</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 px-3 text-xs"
            >
              Change Profile Picture
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <Label className="text-xs">Full Name</Label>
            <Input
              defaultValue="Nheamae General"
              className="h-9 text-sm"
              placeholder="Your full name"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Contact Number</Label>
            <Input
              defaultValue="09123182526"
              className="h-9 text-sm"
              placeholder="09XX XXX XXXX"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <Label className="text-xs">Email Address</Label>
            <Input
              defaultValue="nheamae@gmail.com"
              className="h-9 text-sm"
              placeholder="you@example.com"
              type="email"
            />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Address</Label>
            <Input
              defaultValue="Zone 4 Danao Jasaan"
              className="h-9 text-sm"
              placeholder="Your address"
            />
          </div>
        </div>

        <div className="pt-1">
          <Button className="h-9 px-4 text-sm">Save Changes</Button>
        </div>
      </CardContent>
    </div>
  );
}

function PasswordForm() {
  return (
    <div className="border border-gray-200 bg-white shadow-sm">
      <CardHeader className="pb-3 border-b bg-muted/40">
        <CardTitle className="text-sm font-semibold">
          Change Password
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        <div className="space-y-1">
          <Label className="text-xs">Current Password</Label>
          <Input
            type="password"
            className="h-9 text-sm"
            placeholder="********"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">New Password</Label>
          <Input
            type="password"
            className="h-9 text-sm"
            placeholder="********"
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Confirm New Password</Label>
          <Input
            type="password"
            className="h-9 text-sm"
            placeholder="********"
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-2">
          <Button className="h-9 px-4 text-sm">Update Password</Button>
          <Button
            type="button"
            variant="outline"
            className="h-9 px-4 text-sm"
          >
            Cancel
          </Button>
        </div>
      </CardContent>
    </div>
  );
}

