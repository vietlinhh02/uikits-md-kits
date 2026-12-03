"use client";

import { useState } from "react";
import { Check, Copy, PaperPlaneTilt } from "@phosphor-icons/react";

const SNIPPETS = {
  node: `await cipher.emails.send({\n  from: "team@example.com",\n  to: ["dev@example.com"],\n  subject: "Deployment verified",\n  html: "<p>Build #412 live on edge.</p>",\n});`,
  curl: `curl -X POST https://api.example.com/v1/emails \\\n  -H "Authorization: Bearer cp_live_9f2a..." \\\n  -d '{"from":"team@example.com","to":"dev@example.com"}'`,
} as const;

/**
 * Resend-inspired dark API tester with silver top-edge hairline sheen,
 * live send simulation, and tabular-nums delivery telemetry.
 */
export function SdkEmailTester() {
  const [lang, setLang] = useState<"node" | "curl">("node");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[lang]);
    } catch {
      // ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]">
      {/* Silver top-edge hairline sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(232,232,232,0.2) 33%, rgba(143,143,143,0.75) 64%, transparent 100%)",
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          {(["node", "curl"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setLang(k)}
              className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] uppercase cursor-pointer ${
                lang === k
                  ? "bg-[var(--ink)] text-[var(--bg)] font-medium"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={copyCode}
            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            {copied ? <Check className="h-3 w-3 text-[#38bdf8]" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
          <button
            type="button"
            onClick={() => setStatus("sent")}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--accent)] px-3 py-1 font-mono text-[11px] font-medium text-[#000000] hover:opacity-90 cursor-pointer"
          >
            <PaperPlaneTilt className="h-3 w-3" weight="fill" />
            <span>Test Send</span>
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed text-[var(--ink)]">
        <code>{SNIPPETS[lang]}</code>
      </pre>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-2 font-mono text-[11px] tabular-nums">
        <span className="text-[var(--muted)]">
          DKIM: <strong className="text-[var(--ink)]">Verified</strong> · TLS 1.3
        </span>
        <span className={status === "sent" ? "text-[#38bdf8]" : "text-[var(--muted)]"}>
          {status === "sent" ? "200 OK · id=em_9x41k (38ms)" : "Ready to dispatch"}
        </span>
      </div>
    </div>
  );
}
