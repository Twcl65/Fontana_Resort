 "use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Send, MoreHorizontal, Trash2, Mail } from "lucide-react";
import Link from "next/link";

type ChatMessage = {
  id: number;
  from: "admin" | "client";
  text: string;
  time: string;
};

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    from: "admin",
    text: "Hello! Welcome to Fontana Blue Resort. How can we help you today?",
    time: "10:02 AM",
  },
  {
    id: 2,
    from: "client",
    text: "Hello, I already paid through GCash, is my reservation confirmed?",
    time: "10:04 AM",
  },
  {
    id: 3,
    from: "admin",
    text: "Thank you. Please upload your payment screenshot so we can verify it.",
    time: "10:06 AM",
  },
];

export default function ClientMessagesPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const next: ChatMessage = {
      id: messages.length + 1,
      from: "client",
      text: trimmed,
      time: "Just now",
    };

    setMessages((prev) => [...prev, next]);
    setInput("");
  };

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3"> 
          <div>
            <h1 className="text-md font-semibold tracking-tight">Messages</h1>
            <p className="text-xs text-muted-foreground">
              Chat with Fontana Blue Resort about your reservations and payments.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Badge className="hidden rounded-full bg-emerald-50 px-3 py-1 text-[0.7rem] font-medium text-emerald-700 border border-emerald-200 sm:inline-flex">
            Admin Online
          </Badge>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full"
            aria-label="Messages inbox"
          >
            <Mail className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="border border-gray-200 bg-white shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between gap-4 border-b bg-muted/40 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-[0.7rem] font-semibold text-white">
              FB
            </div>
            <div className="space-y-0.5">
              <CardTitle className="text-sm font-semibold">
                Fontana Blue Resort
              </CardTitle>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <p className="text-[0.7rem] text-muted-foreground">
                  Admin Online
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
              aria-label="Delete conversation"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full"
              aria-label="More options"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="flex h-[350px] flex-col gap-3 p-3 pt-3 sm:p-4">
          <div className="flex-1 space-y-3 overflow-y-auto rounded-md bg-slate-50 p-3">
            {messages.map((m) => {
              const isClient = m.from === "client";

              return (
                <div
                  key={m.id}
                  className={`flex ${isClient ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs sm:text-sm shadow-sm ${
                      isClient
                        ? "rounded-br-sm bg-blue-600 text-white"
                        : "rounded-bl-sm bg-white text-slate-900"
                    }`}
                  >
                    <p>{m.text}</p>
                    <p
                      className={`mt-1 text-[0.65rem] ${
                        isClient ? "text-blue-100/80" : "text-muted-foreground"
                      }`}
                    >
                      {m.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-2 border-t pt-3">
            <div className="flex gap-2">
              <Input
                placeholder="Write your message..."
                className="h-9 text-sm"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <Button
                type="button"
                size="sm"
                className="h-9 px-4 bg-green-600 hover:bg-green-700 text-xs font-semibold"
                onClick={handleSend}
              >
                <Send className="mr-1 h-3.5 w-3.5" />
                Send
              </Button>
            </div>
          </div>
        </CardContent>
      </div>
    </div>
  );
}

