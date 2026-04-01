"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Star, MessageSquareReply, Trash2 } from "lucide-react";

type ReviewRecord = {
  id: string;
  guest: string;
  cottage: string;
  rating: number;
  excerpt: string;
  date: string;
};

const initialReviews: ReviewRecord[] = [
  {
    id: "REV-01",
    guest: "Maria Santos",
    cottage: "Cottage A – Pool View",
    rating: 5,
    excerpt: "Clean rooms and friendly staff. Pool area was perfect for our family.",
    date: "Mar 22, 2026"
  },
  {
    id: "REV-02",
    guest: "Juan Cruz",
    cottage: "Ocean View Cottage",
    rating: 4,
    excerpt: "Great view; Wi-Fi could be stronger in the common area.",
    date: "Mar 18, 2026"
  },
  {
    id: "REV-03",
    guest: "Ana Reyes",
    cottage: "Family Cottage",
    rating: 5,
    excerpt: "Booking and GCash payment were smooth. Will come back.",
    date: "Mar 10, 2026"
  }
];

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i < count ? "fill-amber-400 text-amber-500" : "text-muted-foreground/30"}`} />
      ))}
    </span>
  );
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<ReviewRecord[]>(initialReviews);
  const [search, setSearch] = useState("");
  const [isReplyOpen, setIsReplyOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<ReviewRecord | null>(null);
  const [replyText, setReplyText] = useState("");

  const openReplyDialog = (review: ReviewRecord) => {
    setSelectedReview(review);
    setReplyText("");
    setIsReplyOpen(true);
  };

  const openDeleteDialog = (review: ReviewRecord) => {
    setSelectedReview(review);
    setIsDeleteOpen(true);
  };

  const handleSendReply = () => {
    setIsReplyOpen(false);
    setSelectedReview(null);
    setReplyText("");
  };

  const handleDeleteReview = () => {
    if (!selectedReview) return;
    setReviews((prev) => prev.filter((item) => item.id !== selectedReview.id));
    setIsDeleteOpen(false);
    setSelectedReview(null);
  };

  const filteredReviews = reviews.filter((r) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      r.id.toLowerCase().includes(q) ||
      r.guest.toLowerCase().includes(q) ||
      r.cottage.toLowerCase().includes(q) ||
      r.excerpt.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-md font-semibold tracking-tight">Reviews</h1>
          <p className="text-xs text-muted-foreground">
            Guest feedback and ratings for cottages and overall stay.
          </p>
        </div>
        <Input
          placeholder="Search reviews..."
          className="h-9 w-full text-sm sm:w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="border border-border bg-card">
        <CardHeader className="border-b bg-muted/40 pb-3">
          <CardTitle className="text-base font-semibold">All reviews</CardTitle>
          <p className="text-xs text-muted-foreground">Moderate before publishing to the public site.</p>
        </CardHeader>
        <CardContent className="pt-0">
          <Table bordered={false}>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Guest</TableHead>
                <TableHead>Cottage</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="min-w-[200px]">Comment</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredReviews.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">{r.id}</TableCell>
                  <TableCell className="font-medium">{r.guest}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{r.cottage}</TableCell>
                  <TableCell>
                    <Stars count={r.rating} />
                  </TableCell>
                  <TableCell className="max-w-xs text-sm text-muted-foreground">{r.excerpt}</TableCell>
                  <TableCell className="whitespace-nowrap text-sm text-muted-foreground">{r.date}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 text-xs"
                        onClick={() => openReplyDialog(r)}
                      >
                        <MessageSquareReply className="h-3.5 w-3.5" />
                        Reply
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="h-8 gap-1.5 text-xs"
                        onClick={() => openDeleteDialog(r)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </div>

      <Dialog
        open={isReplyOpen}
        onOpenChange={(open) => {
          setIsReplyOpen(open);
          if (!open) {
            setSelectedReview(null);
            setReplyText("");
          }
        }}
      >
        <DialogContent className="max-w-md gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Reply to Review</DialogTitle>
            <DialogDescription>
              Send a response to {selectedReview?.guest ?? "the guest"}.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-2">
            <p className="rounded-md border border-border bg-muted/40 p-2 text-xs text-muted-foreground">
              {selectedReview?.excerpt}
            </p>
            <textarea
              className="min-h-28 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              placeholder="Write your reply..."
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
            />
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setIsReplyOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-green-600 text-white hover:bg-green-700"
              onClick={handleSendReply}
            >
              Send Reply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog
        open={isDeleteOpen}
        onOpenChange={(open) => {
          setIsDeleteOpen(open);
          if (!open) setSelectedReview(null);
        }}
      >
        <DialogContent className="max-w-sm gap-2 p-4">
          <DialogHeader>
            <DialogTitle>Delete Review</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete review{" "}
              <span className="font-medium text-foreground">
                {selectedReview?.id ?? ""}
              </span>
              ?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setIsDeleteOpen(false)}>
              Cancel
            </Button>
            <Button type="button" variant="destructive" onClick={handleDeleteReview}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
