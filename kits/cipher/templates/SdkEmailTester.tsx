"use client";

import { useState } from "react";
import { Check, Copy, PaperPlaneTilt } from "@phosphor-icons/react";

const SNIPPETS = {
  node: `import { Cipher } from "cipher-sdk";

const cipher = new Cipher(process.env.CIPHER_API_KEY);

await cipher.emails.send({
  from: "team@example.com",
  to: ["dev@example.com"],
  subject: "Deployment verified",
  html: "<p>Build #412 live on edge.</p>",
});`,
  go: `client := cipher.NewClient(os.Getenv("CIPHER_API_KEY"))

params := &cipher.SendEmailRequest{
  From:    "team@example.com",
  To:      []string{"dev@example.com"},
  Subject: "Deployment verified",
}
sent, err := client.Emails.Send(params)`,
  curl: `curl -X POST https://api.example.com/v1/emails \\
  -H "Authorization: Bearer cph_live_99a1..." \\
  -H "Content-Type: application/json" \\
  -d '{"from":"team@example.com","to":["dev@example.com"]}'`,
} as const;

/**
 * Cipher dark API tester with silver top-edge hairline sheen,
 * multi-language SDK switcher, live send simulation, and tabular-nums delivery telemetry.
 */
export function SdkEmailTester() {
  const [lang, setLang] = useState<"node" | "go" | "curl">("node");
  const [copyState, setCopyState] = useState<"idle" | "ok" | "error">("idle");
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPETS[lang]);
      setCopyState("ok");
    } catch {
      setCopyState("error");
    }
    setTimeout(() => setCopyState("idle"), 1600);
  };

  return (
    <div className="relative overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--card,var(--surface))] text-[var(--foreground,var(--ink))]">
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
          {(["node", "go", "curl"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setLang(k)}
              className={`rounded-[6px] px-2.5 py-1 font-mono text-[11px] uppercase cursor-pointer ${
                lang === k
                  ? "bg-[var(--foreground,var(--ink))] text-[var(--background,var(--bg))] font-medium"
                  : "text-[var(--muted-foreground)] hover:text-[var(--foreground,var(--ink))]"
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
            className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted-foreground)] hover:text-[var(--foreground,var(--ink))] cursor-pointer"
          >
            {copyState === "ok" ? <Check className="h-3 w-3 text-[var(--accent)]" /> : <Copy className="h-3 w-3" />}
            <span>{copyState === "ok" ? "Copied" : copyState === "error" ? "Copy failed" : "Copy"}</span>
          </button>
          <button
            type="button"
            onClick={() => setStatus("sent")}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[var(--accent)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--accent-foreground,#05131d)] hover:opacity-90 cursor-pointer"
          >
            <PaperPlaneTilt className="h-3 w-3" weight="fill" />
            <span>Test Send</span>
          </button>
        </div>
      </div>

      <pre className="overflow-x-auto bg-[var(--cp-surface-deep,var(--background))] p-4 font-mono text-xs leading-relaxed text-[var(--foreground,var(--ink))]">
        <code>{SNIPPETS[lang]}</code>
      </pre>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-2 font-mono text-[11px] tabular-nums">
        <span className="text-[var(--muted-foreground)]">
          DKIM: <strong className="text-[var(--foreground,var(--ink))]">Verified</strong> · TLS 1.3
        </span>
        <span className={status === "sent" ? "text-[var(--accent)]" : "text-[var(--muted-foreground)]"}>
          {status === "sent" ? "200 OK · id=cph_9x41k (38ms)" : "Ready to dispatch"}
        </span>
      </div>
    </div>
  );
}
