"use client";

import { useMemo, useState } from "react";
import {
  ArrowsClockwise,
  Check,
  Copy,
  LockSimple,
  Play,
  TerminalWindow,
} from "@phosphor-icons/react";
import { StatusBadge, type MintBadgeTone } from "./StatusBadge";

export type HttpMethod = Extract<MintBadgeTone, "get" | "post" | "put" | "patch" | "delete">;

export interface PlaygroundParam {
  name: string;
  location: "path" | "query" | "header";
  required?: boolean;
  defaultValue: string;
  description: string;
}

export interface PlaygroundResponse {
  status: number;
  statusText: string;
  latencyMs: number;
  body: Record<string, unknown>;
}

export interface ApiPlaygroundPanelProps {
  title?: string;
  method?: HttpMethod;
  baseUrl?: string;
  endpointPath?: string;
  params?: PlaygroundParam[];
  defaultPayload?: string;
  sampleResponse?: PlaygroundResponse;
  onExecute?: (req: {
    method: HttpMethod;
    url: string;
    params: Record<string, string>;
    body: string;
  }) => Promise<PlaygroundResponse> | PlaygroundResponse;
}

type SnippetLang = "curl" | "typescript" | "python" | "go";

const DEFAULT_PARAMS: PlaygroundParam[] = [
  {
    name: "workspace_id",
    location: "path",
    required: true,
    defaultValue: "ws_kestrel_01",
    description: "Target workspace identifier",
  },
  {
    name: "limit",
    location: "query",
    required: false,
    defaultValue: "25",
    description: "Max webhook events per page (1-100)",
  },
];

const DEFAULT_BODY = JSON.stringify(
  {
    url: "https://hooks.arbor.example.com/ingest",
    events: ["deployment.ready", "schema.updated"],
    signing_secret_rotation: "30d",
  },
  null,
  2,
);

const DEFAULT_RESPONSE: PlaygroundResponse = {
  status: 201,
  statusText: "Created",
  latencyMs: 84,
  body: {
    id: "whk_01J9M4V8R2KESTREL",
    workspace_id: "ws_kestrel_01",
    status: "active",
    signing_algorithm: "hmac-sha256",
    delivery_rate: "99.98%",
    created_at: "2026-12-04T08:15:22Z",
  },
};

/**
 * Interactive Mint REST API "Try-It" request playground with live parameter interpolation,
 * multi-language SDK snippet generator (cURL, TypeScript, Python, Go), copy confirmation pop,
 * and animated JSON response reveal (mtJsonReveal).
 */
export function ApiPlaygroundPanel({
  title = "Try Endpoint",
  method = "post",
  baseUrl = "https://api.northstar.example.com",
  endpointPath = "/v2/workspaces/{workspace_id}/webhooks",
  params = DEFAULT_PARAMS,
  defaultPayload = DEFAULT_BODY,
  sampleResponse = DEFAULT_RESPONSE,
  onExecute,
}: ApiPlaygroundPanelProps) {
  const [paramValues, setParamValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(params.map((p) => [p.name, p.defaultValue])),
  );
  const [requestBody, setRequestBody] = useState(defaultPayload);
  const [lang, setLang] = useState<SnippetLang>("curl");
  const [copied, setCopied] = useState(false);
  const [running, setRunning] = useState(false);
  const [response, setResponse] = useState<PlaygroundResponse | null>(sampleResponse);
  const [runCount, setRunCount] = useState(1);

  const resolvedUrl = useMemo(() => {
    let url = `${baseUrl}${endpointPath}`;
    const queryParts: string[] = [];
    for (const p of params) {
      const val = paramValues[p.name] ?? p.defaultValue;
      if (p.location === "path") {
        url = url.replace(`{${p.name}}`, encodeURIComponent(val || p.defaultValue));
      } else if (p.location === "query" && val.trim().length > 0) {
        queryParts.push(`${encodeURIComponent(p.name)}=${encodeURIComponent(val)}`);
      }
    }
    return queryParts.length > 0 ? `${url}?${queryParts.join("&")}` : url;
  }, [baseUrl, endpointPath, params, paramValues]);

  const hasBody = method === "post" || method === "put" || method === "patch";

  const generatedSnippet = useMemo(() => {
    const upper = method.toUpperCase();
    if (lang === "curl") {
      return [
        `curl -X ${upper} "${resolvedUrl}" \\`,
        `  -H "Authorization: Bearer nst_live_9f83a1" \\`,
        `  -H "Content-Type: application/json"${hasBody ? " \\" : ""}`,
        ...(hasBody ? [`  -d '${requestBody.replace(/\n/g, " ")}'`] : []),
      ].join("\n");
    }
    if (lang === "typescript") {
      return [
        `const res = await fetch("${resolvedUrl}", {`,
        `  method: "${upper}",`,
        `  headers: {`,
        `    Authorization: "Bearer nst_live_9f83a1",`,
        `    "Content-Type": "application/json",`,
        `  },`,
        ...(hasBody ? [`  body: JSON.stringify(${requestBody}),`] : []),
        `});`,
        `const data = await res.json();`,
      ].join("\n");
    }
    if (lang === "python") {
      return [
        `import httpx`,
        ``,
        `response = httpx.request(`,
        `    "${upper}",`,
        `    "${resolvedUrl}",`,
        `    headers={"Authorization": "Bearer nst_live_9f83a1"},`,
        ...(hasBody ? [`    json=${requestBody},`] : []),
        `)`,
        `print(response.json())`,
      ].join("\n");
    }
    return [
      `req, _ := http.NewRequest("${upper}", "${resolvedUrl}", bodyReader)`,
      `req.Header.Set("Authorization", "Bearer nst_live_9f83a1")`,
      `req.Header.Set("Content-Type", "application/json")`,
      `resp, err := http.DefaultClient.Do(req)`,
    ].join("\n");
  }, [lang, method, resolvedUrl, hasBody, requestBody]);

  const handleCopy = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(generatedSnippet);
      }
    } catch {
      // Clipboard write may be blocked in sandboxed frames; keep UI feedback consistent.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = async () => {
    setRunning(true);
    try {
      if (onExecute) {
        const res = await onExecute({
          method,
          url: resolvedUrl,
          params: paramValues,
          body: requestBody,
        });
        setResponse(res);
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 180));
        setResponse({
          ...sampleResponse,
          latencyMs: 68 + ((runCount * 17) % 45),
          body: {
            ...sampleResponse.body,
            workspace_id: paramValues.workspace_id || "ws_kestrel_01",
            request_seq: runCount + 1,
          },
        });
      }
      setRunCount((c) => c + 1);
    } finally {
      setRunning(false);
    }
  };

  return (
    <section
      aria-label={title}
      className="mt-sheet-card overflow-hidden bg-[var(--card)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <StatusBadge tone={method} label={method.toUpperCase()} />
          <code className="mt-mono truncate text-xs font-medium text-[var(--foreground)]">
            {endpointPath}
          </code>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[var(--muted-foreground)]">
          <LockSimple className="h-3 w-3 text-[var(--mt-emerald-deep)]" aria-hidden="true" />
          Bearer Auth
        </span>
      </div>

      <div className="space-y-4 p-4">
        {params.length > 0 && (
          <div className="space-y-2.5">
            <div className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              Parameters
            </div>
            <div className="space-y-2">
              {params.map((param) => (
                <label key={param.name} className="block space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="mt-mono text-xs font-medium text-[var(--foreground)]">
                        {param.name}
                      </span>
                      <span className="mt-mono rounded border border-[var(--border)] bg-[var(--mt-surface-raised)] px-1.5 py-0.5 text-[10px] text-[var(--muted-foreground)]">
                        {param.location}
                      </span>
                    </span>
                    {param.required && (
                      <StatusBadge tone="required" label="REQUIRED" compact />
                    )}
                  </div>
                  <input
                    type="text"
                    value={paramValues[param.name] ?? ""}
                    onChange={(e) =>
                      setParamValues((prev) => ({
                        ...prev,
                        [param.name]: e.target.value,
                      }))
                    }
                    className="mt-mono h-8 w-full rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--background)] px-2.5 text-xs text-[var(--foreground)] focus:border-[var(--ring)] focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {hasBody && (
          <label className="block space-y-1.5">
            <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--muted-foreground)]">
              JSON Body
            </span>
            <textarea
              rows={5}
              value={requestBody}
              onChange={(e) => setRequestBody(e.target.value)}
              className="mt-mono w-full rounded-[var(--radius-btn)] border border-[var(--input)] bg-[var(--surface)] p-2.5 text-[11.5px] leading-relaxed text-[var(--foreground)] focus:border-[var(--ring)] focus:outline-none"
            />
          </label>
        )}

        <div className="mt-code-slab overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--mt-code-border)] bg-[var(--mt-code-surface)] px-3 py-2">
            <div role="tablist" aria-label="Request snippet language" className="flex items-center gap-1">
              {(["curl", "typescript", "python", "go"] as SnippetLang[]).map((tab) => {
                const selected = tab === lang;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setLang(tab)}
                    className={`rounded-[var(--radius-btn)] px-2 py-0.5 font-mono text-[11px] transition-colors ${
                      selected
                        ? "bg-[var(--mt-code-bg)] font-semibold text-[var(--mt-code-emerald)]"
                        : "text-[var(--mt-code-muted)] hover:text-[var(--mt-code-fg)]"
                    }`}
                  >
                    {tab === "curl"
                      ? "cURL"
                      : tab === "typescript"
                        ? "TS"
                        : tab === "python"
                          ? "Python"
                          : "Go"}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy request snippet"
              className="inline-flex items-center gap-1 rounded-[var(--radius-btn)] border border-[var(--mt-code-border)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--mt-code-muted)] hover:text-[var(--mt-code-fg)]"
            >
              {copied ? (
                <span className="mt-copy-pop inline-flex items-center gap-1 text-[var(--mt-code-emerald)]">
                  <Check className="h-3 w-3" weight="bold" aria-hidden="true" />
                  Copied
                </span>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-3 text-[11.5px] leading-relaxed text-[var(--mt-code-fg)]">
            <code>{generatedSnippet}</code>
          </pre>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--muted-foreground)]">
            <TerminalWindow className="h-3.5 w-3.5" aria-hidden="true" />
            Sandbox mode
          </span>
          <button
            type="button"
            disabled={running}
            onClick={handleSend}
            className="mt-primary-btn px-3.5 py-2 text-xs disabled:opacity-50"
          >
            {running ? (
              <ArrowsClockwise className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" weight="fill" aria-hidden="true" />
            )}
            <span>{running ? "Sending..." : "Send Request"}</span>
          </button>
        </div>

        <div aria-live="polite" className="sr-only">
          {copied ? "Snippet copied to clipboard" : ""}
        </div>

        {response && (
          <div
            key={runCount}
            className="mt-json-reveal overflow-hidden rounded-[var(--radius)] border border-[var(--mt-code-border)] bg-[var(--mt-code-bg)]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--mt-code-border)] bg-[var(--mt-code-surface)] px-3 py-2">
              <div className="flex items-center gap-2">
                <span className="mt-mono inline-flex items-center rounded bg-[var(--success-wash)] px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--mt-emerald-deep)]">
                  {response.status} {response.statusText}
                </span>
                <span className="mt-mono text-[10.5px] text-[var(--mt-code-muted)]">
                  application/json
                </span>
              </div>
              <span className="mt-mono text-[10.5px] text-[var(--mt-code-emerald)]">
                {response.latencyMs} ms
              </span>
            </div>
            <pre className="max-h-56 overflow-auto p-3 text-[11.5px] leading-relaxed text-[var(--mt-code-fg)]">
              <code>{JSON.stringify(response.body, null, 2)}</code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
