"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, Loader2 } from "lucide-react";
import {
  Send,
  Sparkles,
  Truck,
  Route,
  Wrench,
  Fuel,
  User,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AssistantErrorState {
  message: string;
}

interface AssistantMetricSummary {
  totalVehicles: number;
  availableVehicles: number;
  activeTrips: number;
  completedTrips: number;
  totalRevenue: number;
  avgFuelEfficiency: number;
  overdueMaintenance: number;
  atRiskDrivers: number;
  topVehicle: string;
  topDriver: string;
}

interface AssistantContext {
  profileName: string;
  metrics: AssistantMetricSummary;
  recentTrips: Array<{ id: string; source: string; destination: string; status: string }>;
  suggestions: Array<{ text: string; icon: string }>;
}

interface AIAssistantPanelProps {
  context: AssistantContext;
}

const iconMap: Record<string, LucideIcon> = {
  fuel: Fuel,
  truck: Truck,
  user: User,
  wrench: Wrench,
  route: Route,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
};

export function AIAssistantPanel({ context }: AIAssistantPanelProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Hello ${context.profileName}! I reviewed the latest fleet activity and I’m ready to help with operations, maintenance, and dispatch questions.`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorState, setErrorState] = useState<AssistantErrorState | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const suggestions = useMemo(() => context.suggestions, [context.suggestions]);

  const handleSend = async (text?: string) => {
    const message = (text ?? input).trim();
    if (!message) {
      return;
    }

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: message,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setErrorState(null);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          context,
          stream: false,
        }),
      });

      const payload = (await response.json()) as { content?: string; error?: string };
      if (!response.ok || !payload.content) {
        throw new Error(payload.error ?? "Unable to reach the AI assistant.");
      }

      const aiMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: payload.content,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unexpected AI assistant error.";
      setErrorState({ message });
      const aiMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: `I hit a problem while generating an answer: ${message}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-4">
      <div className="lg:col-span-3">
        <Card className="flex h-[calc(100vh-240px)] flex-col">
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.length === 0 ? null : (
              messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("flex gap-3", msg.role === "user" ? "justify-end" : "justify-start")}
                >
                  {msg.role === "assistant" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                      <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap",
                      msg.role === "user"
                        ? "bg-[var(--primary)] text-white rounded-br-md"
                        : "bg-[var(--muted)] rounded-bl-md"
                    )}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white text-xs font-bold">
                      JD
                    </div>
                  )}
                </motion.div>
              ))
            )}
            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                </div>
                <div className="rounded-2xl rounded-bl-md bg-[var(--muted)] px-4 py-3">
                  <div className="flex items-center gap-2 text-sm text-[var(--muted-fg)]">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Thinking with Groq…</span>
                  </div>
                </div>
              </motion.div>
            )}
            {errorState && (
              <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
                <AlertCircle className="h-4 w-4" />
                <span>{errorState.message}</span>
              </div>
            )}
          </div>

          <div className="border-t border-[var(--border-color)] p-4">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                void handleSend();
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about fleet health, maintenance, or trips"
                className="flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--muted)] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                disabled={isTyping}
              />
              <Button type="submit" size="icon" disabled={isTyping || !input.trim()} className="rounded-xl h-10 w-10">
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-[10px] text-center text-[var(--muted-fg)]">
              Responses are generated from your live fleet context and operational data via Groq.
            </p>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Quick Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {suggestions.map((suggestion) => {
              const Icon = iconMap[suggestion.icon] ?? Sparkles;
              return (
                <button
                  key={suggestion.text}
                  onClick={() => void handleSend(suggestion.text)}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs transition-all hover:bg-[var(--muted)] cursor-pointer"
                >
                  <Icon className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                  <span className="line-clamp-2">{suggestion.text}</span>
                </button>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Live Fleet Snapshot</CardTitle>
            <CardDescription className="text-xs">Current operations summary</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-xs text-[var(--muted-fg)]">
            <div className="flex items-center justify-between rounded-lg bg-[var(--muted)] px-3 py-2">
              <span className="flex items-center gap-2"><Truck className="h-3.5 w-3.5 text-[var(--primary)]" />Vehicles</span>
              <span className="font-semibold text-[var(--fg)]">{context.metrics.totalVehicles}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[var(--muted)] px-3 py-2">
              <span className="flex items-center gap-2"><Route className="h-3.5 w-3.5 text-[var(--primary)]" />Active Trips</span>
              <span className="font-semibold text-[var(--fg)]">{context.metrics.activeTrips}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[var(--muted)] px-3 py-2">
              <span className="flex items-center gap-2"><Wrench className="h-3.5 w-3.5 text-[var(--primary)]" />Maintenance</span>
              <span className="font-semibold text-[var(--fg)]">{context.metrics.overdueMaintenance}</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-[var(--muted)] px-3 py-2">
              <span className="flex items-center gap-2"><Fuel className="h-3.5 w-3.5 text-[var(--primary)]" />Fuel Efficiency</span>
              <span className="font-semibold text-[var(--fg)]">{context.metrics.avgFuelEfficiency.toFixed(1)} km/L</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
