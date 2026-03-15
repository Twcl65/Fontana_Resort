 "use client";

import { useState, ChangeEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Star, ArrowLeft, X, CheckCircle2 } from "lucide-react";
import Link from "next/link";

type Rating = 1 | 2 | 3 | 4 | 5;

export default function ClientFeedbackPage() {
  const [rating, setRating] = useState<Rating>(4);
  const [hoverRating, setHoverRating] = useState<Rating | null>(null);
  const [title, setTitle] = useState("So Nice");
  const [feedback, setFeedback] = useState(
    "Had a wonderful stay at Fontana Blue Resort! The cottage was cozy and comfortable, and the pool was clean and relaxing. Great place to unwind!"
  );
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoName(file ? file.name : null);
  };

  const handlePrimarySubmit = () => {
    setShowSubmitConfirm(true);
  };

  const handleConfirmSubmit = () => {
    setShowSubmitConfirm(false);
    setShowSuccessDialog(true);
  };

  const handlePrimaryCancel = () => {
    setShowCancelConfirm(true);
  };

  const handleCancelYes = () => {
    setShowCancelConfirm(false);
    setTitle("");
    setFeedback("");
    setPhotoName(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-md font-semibold tracking-tight">Feedback</h1>
          <p className="text-xs text-muted-foreground">
            Leave a review about your stay at Fontana Blue Resort.
          </p>
        </div>
      </div>

      <div className="border border-gray-200 bg-white shadow-sm">
        <CardHeader className="pb-3 border-b bg-muted/40">
          <CardTitle className="text-sm font-semibold">
            Leave a Review
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5 pt-4">
          <div className="space-y-1.5">
            <Label className="text-xs">Rate Your Experience</Label>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((value) => {
                  const v = value as Rating;
                  const activeValue = hoverRating ?? rating;
                  return (
                    <button
                      key={v}
                      type="button"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-transparent"
                      onMouseEnter={() => setHoverRating(v)}
                      onMouseLeave={() => setHoverRating(null)}
                      onClick={() => setRating(v)}
                    >
                      <Star
                        className={`h-5 w-5 ${
                          v <= activeValue
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-muted-foreground">
                {rating >= 4 ? "Good" : rating === 3 ? "Okay" : "Needs improvement"}
              </p>
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Review Title</Label>
            <Input
              className="h-9 text-sm"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short title for your review"
            />
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Your Feedback</Label>
            <Textarea
              className="min-h-[90px] resize-none text-sm"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tell us about your experience..."
            />
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Upload Photo (optional)</Label>
            <div className="flex items-center gap-2">
              <Input
                id="feedback-photo"
                type="file"
                className="hidden"
                accept="image/*"
                onChange={handleFileChange}
              />
              <label
                htmlFor="feedback-photo"
                className="inline-flex cursor-pointer items-center rounded-md border border-input bg-background px-3 py-1.5 text-xs font-medium hover:bg-muted"
              >
                Choose File
              </label>
              <p className="text-[0.7rem] text-muted-foreground">
                {photoName ?? "No file chosen"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap justify-end gap-2 pt-2">
          <Button
              type="button"
              variant="destructive"
              className="h-9 px-4 text-sm"
              onClick={handlePrimaryCancel}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="h-9 px-4 text-sm"
              onClick={handlePrimarySubmit}
            >
              Submit Review
            </Button>
          </div>
        </CardContent>
      </div>

      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-sm border border-border bg-card">
            <CardHeader className="pb-2 border-b">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-sm font-semibold">
                  Submit review?
                </CardTitle>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 rounded-full"
                  onClick={() => setShowSubmitConfirm(false)}
                  aria-label="Close"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <p className="text-xs text-muted-foreground">
                Are you sure you want to submit this review? You will not be able
                to edit it afterwards.
              </p>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowSubmitConfirm(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={handleConfirmSubmit}
                >
                  Submit
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {showSuccessDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-sm border border-border bg-card">
            <CardHeader className="pb-2 border-b">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <CardTitle className="text-sm font-semibold">
                  Review submitted
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <p className="text-xs text-muted-foreground">
                Thank you for your feedback. It helps us improve your experience at
                Fontana Blue Resort.
              </p>
              <div className="flex justify-end">
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-4 text-xs"
                  onClick={() => setShowSuccessDialog(false)}
                >
                  OK
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {showCancelConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-sm border border-border bg-card">
            <CardHeader className="pb-2 border-b">
              <CardTitle className="text-sm font-semibold">
                Cancel review?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <p className="text-xs text-muted-foreground">
                Are you sure you want to cancel? Your current review text will be
                cleared.
              </p>
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => setShowCancelConfirm(false)}
                >
                  No, keep editing
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={handleCancelYes}
                >
                  Yes, cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

