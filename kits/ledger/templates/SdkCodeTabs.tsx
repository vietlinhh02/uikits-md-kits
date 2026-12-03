"use client";

import { useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

const SNIPPETS = {
  node: `const paymentIntent = await ledger.paymentIntents.create({\n  amount: 4200,\n  currency: "usd",\n  automatic_payment_methods: { enabled: true },\n});`,
  python: `intent = ledger.PaymentIntent.create(\n  amount=4200,\n  currency="usd",\n  automatic_payment_methods={"enabled": True},\n)`,
  curl: `curl https://api.example.com/v1/payment_intents \\\n  -u EXAMPLE_API_KEY: \\\n  -d amount=4200 \\\n  -d currency=usd`,
} as const;

type Lang = keyof typeof SNIPPETS;

export function SdkCodeTabs() {
  const [lang, setLang] = useState<Lang>("node");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SNIPPETS[lang]);
      setCopyStatus("copied");
      setTimeout(() => setCopyStatus("idle"), 2500);
    } catch {
      setCopyStatus("error");
      setTimeout(() => setCopyStatus("idle"), 2500);
    }
  }

  return (
    <div className="overflow-hidden rounded-[8px] bg-[#1a1f36] text-slate-100 shadow-lg border border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          {(["node", "python", "curl"] as Lang[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setLang(key)}
              className={`rounded-[4px] px-2.5 py-1 font-mono text-[11px] uppercase transition-colors cursor-pointer ${
                lang === key
                  ? "bg-[#635bff] text-white"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#00d4ff] hover:text-white cursor-pointer"
        >
          {copyStatus === "copied" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{copyStatus === "copied" ? "Copied" : copyStatus === "error" ? "Copy failed" : "Copy"}</span>
        </button>
      </div>

      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#c9d7ff]">
        <code>{SNIPPETS[lang]}</code>
      </pre>
    </div>
  );
}
