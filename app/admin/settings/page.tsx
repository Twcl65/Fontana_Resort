"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Tab = "resort" | "password";

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("resort");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-md font-semibold tracking-tight">Settings</h1>
        <p className="text-xs text-muted-foreground">
          Resort profile and payment details shown to guests.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-[220px,1fr]">
        <div className="space-y-2">
          <Button
            variant={activeTab === "resort" ? "default" : "outline"}
            className="w-full justify-start"
            size="sm"
            onClick={() => setActiveTab("resort")}
          >
            Resort & payments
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

        {activeTab === "resort" ? <ResortForm /> : <PasswordForm />}
      </div>
    </div>
  );
}

function ResortForm() {
  return (
    <div className="border border-gray-200 bg-white shadow-sm">
      <CardHeader className="border-b bg-muted/40 pb-3">
        <CardTitle className="text-sm font-semibold">Resort information</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 pt-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <Label className="text-xs">Resort name</Label>
            <Input defaultValue="Fontana Blue Resort" className="h-9 text-sm" />
          </div>
          <div className="space-y-1">
            <Label className="text-xs">Public contact number</Label>
            <Input defaultValue="0912-345-6789" className="h-9 text-sm" />
          </div>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">GCash display name</Label>
          <Input defaultValue="Fontana Blue Resort" className="h-9 text-sm" />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">GCash number</Label>
          <Input defaultValue="0912-345-6789" className="h-9 text-sm" />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Support email</Label>
          <Input defaultValue="support@fontanablue.com" className="h-9 text-sm" type="email" />
        </div>
        <div className="pt-1">
          <Button className="h-9 px-4 text-sm">Save changes</Button>
        </div>
      </CardContent>
    </div>
  );
}

function PasswordForm() {
  return (
    <div className="border border-gray-200 bg-white shadow-sm">
      <CardHeader className="border-b bg-muted/40 pb-3">
        <CardTitle className="text-sm font-semibold">Change password</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-4">
        <div className="space-y-1">
          <Label className="text-xs">Current password</Label>
          <Input type="password" className="h-9 text-sm" placeholder="••••••••" />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">New password</Label>
          <Input type="password" className="h-9 text-sm" placeholder="••••••••" />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Confirm new password</Label>
          <Input type="password" className="h-9 text-sm" placeholder="••••••••" />
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          <Button className="h-9 px-4 text-sm">Update password</Button>
          <Button type="button" variant="outline" className="h-9 px-4 text-sm">
            Cancel
          </Button>
        </div>
      </CardContent>
    </div>
  );
}
