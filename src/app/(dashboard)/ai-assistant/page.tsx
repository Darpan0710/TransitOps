"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Bot, User, Truck, Route, BarChart3, Wrench, Fuel, Lightbulb, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const suggestions = [
  { text: "Which vehicle has the worst fuel efficiency?", icon: Fuel },
  { text: "Summarize fleet health for this month", icon: Truck },
  { text: "Which drivers have the highest safety scores?", icon: User },
  { text: "What's the total maintenance cost this quarter?", icon: Wrench },
  { text: "Show me trips that generated the most revenue", icon: Route },
  { text: "Predict maintenance needs for next week", icon: Lightbulb },
];

const mockResponses: Record<string, string> = {
  "Which vehicle has the worst fuel efficiency?":
    "Based on this month's data, **TRK-012** has the lowest fuel efficiency at **4.2 km/L**, which is 38% below the fleet average of 8.4 km/L.\n\n**Possible causes:**\n- Last maintenance was 45 days ago (overdue for routine service)\n- Fuel injector replacement was flagged but not yet completed\n\n**Recommendation:** Schedule an immediate fuel system inspection. Similar vehicles improved efficiency by 22% after injector service.",
  "Summarize fleet health for this month":
    "## Fleet Health Summary — July 2025\n\n**Overall Score: 82/100** *(Good)*\n\n- **142 vehicles** in fleet, **73.2% utilization** (↑ from 70%)\n- **38 active trips**, **1,247 completed** this year\n- **Revenue:** $284.5K (↑ 18.2% MoM)\n- **Fuel costs:** $45.2K (↓ 3.2% — route optimizations working)\n- **Maintenance:** $18.7K, 2 active repairs\n\n**⚠️ Attention needed:**\n- TRK-012: Low fuel efficiency (4.2 km/L)\n- Driver Alex Kumar: License expiring in 7 days\n- VAN-08: Overdue for routine maintenance\n\n**✅ Highlights:**\n- VAN-05: Top performer with 35% ROI\n- Raj Patel: 96 safety score, 28 trips completed",
  "default":
    "I've analyzed your fleet data and here are the key insights:\n\n1. **Fleet utilization** is at 73.2%, which is above industry average\n2. **Top performing vehicle:** VAN-05 with 12.4 km/L fuel efficiency\n3. **Total revenue** this month: $284.5K\n4. **Cost optimization opportunity:** Route optimization for Mumbai-Delhi corridor could save ~$2,400/month\n\nWould you like me to drill deeper into any of these areas?",
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text?: string) => {
    const message = text || input;
    if (!message.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: "user", content: message, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    await new Promise((r) => setTimeout(r, 1500));

    const response = mockResponses[message] || mockResponses["default"];
    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "assistant", content: response, timestamp: new Date() };
    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2" style={{ fontFamily: "var(--font-display)" }}>
            <Sparkles className="h-6 w-6 text-[var(--accent)]" />
            AI Assistant
          </h1>
          <p className="text-sm text-[var(--muted-fg)]">Ask anything about your fleet, trips, costs, and operations.</p>
        </div>
        <Badge variant="purple" className="gap-1"><Sparkles className="h-3 w-3" />Powered by Gemini</Badge>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Chat area */}
        <div className="lg:col-span-3">
          <Card className="flex flex-col h-[calc(100vh-220px)]">
            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
              {messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary mb-6">
                    <Bot className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: "var(--font-display)" }}>How can I help you today?</h3>
                  <p className="text-sm text-[var(--muted-fg)] max-w-md mb-8">
                    I can analyze your fleet data, predict maintenance needs, summarize reports, and answer questions about your operations.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2 max-w-lg w-full">
                    {suggestions.slice(0, 4).map((s) => (
                      <button
                        key={s.text}
                        onClick={() => handleSend(s.text)}
                        className="flex items-center gap-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3 text-left text-sm transition-all hover:border-[var(--primary)]/30 hover:bg-[var(--muted)] cursor-pointer"
                      >
                        <s.icon className="h-4 w-4 text-[var(--primary)] shrink-0" />
                        <span className="line-clamp-2 text-xs">{s.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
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
                      <div className={cn(
                        "max-w-[75%] rounded-2xl px-4 py-3 text-sm",
                        msg.role === "user"
                          ? "bg-[var(--primary)] text-white rounded-br-md"
                          : "bg-[var(--muted)] rounded-bl-md"
                      )}>
                        <div className="whitespace-pre-wrap leading-relaxed" dangerouslySetInnerHTML={{
                          __html: msg.content
                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                            .replace(/## (.*?)$/gm, '<h3 class="text-base font-bold mt-2 mb-1">$1</h3>')
                            .replace(/- (.*?)$/gm, '<li class="ml-4">$1</li>')
                            .replace(/\n/g, '<br/>')
                        }} />
                      </div>
                      {msg.role === "user" && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white text-xs font-bold">
                          JD
                        </div>
                      )}
                    </motion.div>
                  ))}
                  {isTyping && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10">
                        <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                      </div>
                      <div className="rounded-2xl rounded-bl-md bg-[var(--muted)] px-4 py-3">
                        <div className="flex gap-1">
                          <div className="h-2 w-2 rounded-full bg-[var(--muted-fg)] animate-bounce" style={{ animationDelay: "0ms" }} />
                          <div className="h-2 w-2 rounded-full bg-[var(--muted-fg)] animate-bounce" style={{ animationDelay: "150ms" }} />
                          <div className="h-2 w-2 rounded-full bg-[var(--muted-fg)] animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </>
              )}
            </div>

            {/* Input */}
            <div className="border-t border-[var(--border-color)] p-4">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about your fleet, trips, costs..."
                  className="flex-1 rounded-xl border border-[var(--border-color)] bg-[var(--muted)] px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] transition-all"
                  disabled={isTyping}
                />
                <Button type="submit" size="icon" disabled={isTyping || !input.trim()} className="rounded-xl h-10 w-10">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              <p className="mt-2 text-[10px] text-center text-[var(--muted-fg)]">
                AI responses are based on your fleet data. Always verify critical decisions.
              </p>
            </div>
          </Card>
        </div>

        {/* Suggestions sidebar */}
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3"><CardTitle className="text-sm">Quick Questions</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {suggestions.map((s) => (
                <button
                  key={s.text}
                  onClick={() => handleSend(s.text)}
                  className="flex items-center gap-2 w-full rounded-lg px-3 py-2 text-left text-xs transition-all hover:bg-[var(--muted)] cursor-pointer"
                >
                  <s.icon className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" />
                  <span className="line-clamp-2">{s.text}</span>
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3"><CardTitle className="text-sm">AI Capabilities</CardTitle></CardHeader>
            <CardContent>
              <ul className="space-y-2 text-xs text-[var(--muted-fg)]">
                <li className="flex items-start gap-2"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />Fleet health analysis</li>
                <li className="flex items-start gap-2"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />Natural language trip creation</li>
                <li className="flex items-start gap-2"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />Report chat & Q&A</li>
                <li className="flex items-start gap-2"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />Maintenance predictions</li>
                <li className="flex items-start gap-2"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />Fuel anomaly detection</li>
                <li className="flex items-start gap-2"><Sparkles className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />Driver performance analysis</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
