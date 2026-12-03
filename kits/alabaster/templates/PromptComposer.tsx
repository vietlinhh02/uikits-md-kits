"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowUp } from "@phosphor-icons/react";

export function PromptComposer({
  onSubmitPrompt,
  placeholder = "Ask a question or refine the draft...",
}: {
  onSubmitPrompt: (value: string) => void;
  placeholder?: string;
}) {
  const id = useId();
  const [value, setValue] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSubmitPrompt(trimmed);
    setValue("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-3 shadow-xs transition-colors focus-within:border-[var(--accent)] focus-within:ring-2 focus-within:ring-[var(--accent)]/20"
    >
      <label className="sr-only" htmlFor={id}>Message</label>
      <textarea
        id={id}
        rows={2}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }
        }}
        placeholder={placeholder}
        className="w-full resize-none bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] outline-none"
      />
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-xs text-[var(--muted-foreground)]">Enter to send · Shift + Enter for a new line</span>
        <button
          type="submit"
          aria-label="Send message"
          disabled={!value.trim()}
          className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-[var(--accent)] text-[var(--accent-foreground)] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
