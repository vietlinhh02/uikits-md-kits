"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Paperclip } from "@phosphor-icons/react";

export function PromptComposer({
  onSubmitPrompt,
  placeholder = "Ask anything or refine the live artifact...",
}: {
  onSubmitPrompt?: (value: string) => void;
  placeholder?: string;
}) {
  const [value, setValue] = useState("");
  const [model, setModel] = useState<"Sonnet 4" | "Opus 4">("Sonnet 4");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSubmitPrompt?.(trimmed);
    setValue("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[18px] border border-[#dedcd1] bg-white p-3 shadow-xs focus-within:border-[#d97757] focus-within:ring-2 focus-within:ring-[#d97757]/20 transition-all"
    >
      <textarea
        rows={2}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-none bg-transparent text-sm text-[#141413] placeholder-[#87857e] outline-none"
      />
      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Attach context"
            className="rounded-[8px] p-1.5 text-[#5e5d59] hover:bg-[#f0eee6] cursor-pointer"
          >
            <Paperclip className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setModel((m) => (m === "Sonnet 4" ? "Opus 4" : "Sonnet 4"))}
            className="rounded-[8px] bg-[#f0eee6] px-2.5 py-1 font-mono text-[11px] text-[#30302e] hover:bg-[#e8e5db] cursor-pointer"
          >
            {model}
          </button>
        </div>

        <button
          type="submit"
          aria-label="Send message"
          className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#d97757] text-white hover:bg-[#c96848] transition-colors cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
