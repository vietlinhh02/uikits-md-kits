"use client";

import { useState } from "react";
import { PaperPlaneTilt, Robot, Sparkle, User } from "@phosphor-icons/react";

export interface CopilotMessage {
  id: string;
  sender: "customer" | "ai" | "agent";
  text: string;
  time: string;
}

const INITIAL_THREAD: CopilotMessage[] = [
  {
    id: "m1",
    sender: "customer",
    text: "Hi! Our SSO callback URL changed after rotating domains and our team is locked out.",
    time: "10:14 AM",
  },
  {
    id: "m2",
    sender: "ai",
    text: "Draft suggestion: I verified workspace_882 and queued a verified recovery link + SAML ACS update.",
    time: "10:14 AM",
  },
];

const QUICK_MACROS = [
  "Send verified 2FA reset link",
  "Issue prorated invoice credit ($29)",
  "Escalate to Tier-2 Solutions",
];

/**
 * Interactive AI support copilot thread composer implementing Relay v2.1.0
 * crisp blue user bubbles, midnight escalation status, and canned macros.
 */
export function AiSupportCopilotThread({
  initialMessages = INITIAL_THREAD,
}: {
  initialMessages?: CopilotMessage[];
}) {
  const [messages, setMessages] = useState<CopilotMessage[]>(initialMessages);
  const [draft, setDraft] = useState("Sending your recovery link now — check your inbox in 30s.");
  const [resolved, setResolved] = useState(false);

  function sendReply(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${prev.length + 1}`,
        sender: "agent",
        text: draft.trim(),
        time: "Just now",
      },
    ]);
    setDraft("");
  }

  return (
    <section
      aria-label="AI Support Copilot Thread"
      className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
    >
      {/* Header Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[#030d26] text-white px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Robot className="h-4 w-4 text-[#68a9f7]" weight="fill" />
          <span>Ticket #RLY-2041 · Workspace SSO Recovery</span>
        </div>
        <button
          type="button"
          onClick={() => setResolved((r) => !r)}
          className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase cursor-pointer ${
            resolved ? "bg-[#22c55e] text-[#030d26]" : "bg-white/15 text-white hover:bg-white/25"
          }`}
        >
          {resolved ? "Resolved" : "Mark Resolved"}
        </button>
      </div>

      {/* Message List */}
      <div className="space-y-3 bg-[var(--surface)] p-4 max-h-72 overflow-y-auto">
        {messages.map((msg) => {
          const isCustomer = msg.sender === "customer";
          return (
            <div key={msg.id} className={`flex ${isCustomer ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[82%] rounded-[12px] px-3.5 py-2.5 text-xs leading-relaxed shadow-xs ${
                  isCustomer
                    ? "bg-[var(--bg)] border border-[var(--border)] text-[var(--ink)]"
                    : msg.sender === "ai"
                    ? "bg-[var(--rl-blue-tint,rgba(25,114,245,0.08))] border border-[var(--accent)]/30 text-[var(--ink)]"
                    : "bg-[var(--accent)] text-white"
                }`}
              >
                <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] opacity-75">
                  {msg.sender === "ai" ? (
                    <Sparkle className="h-3 w-3 text-[var(--accent)]" weight="fill" />
                  ) : (
                    <User className="h-3 w-3" />
                  )}
                  <span className="uppercase">{msg.sender}</span>
                  <span>· {msg.time}</span>
                </div>
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Macro Chips & Composer */}
      <div className="border-t border-[var(--border)] bg-[var(--bg)] p-3.5 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_MACROS.map((macro) => (
            <button
              key={macro}
              type="button"
              onClick={() => setDraft(macro)}
              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
            >
              + {macro}
            </button>
          ))}
        </div>

        <form onSubmit={sendReply} className="flex gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a reply or insert AI macro..."
            className="flex-1 rounded-[8px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:opacity-95 cursor-pointer"
          >
            <PaperPlaneTilt className="h-3.5 w-3.5" weight="fill" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </section>
  );
}
