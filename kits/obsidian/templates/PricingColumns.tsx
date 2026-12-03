"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";

const TIERS = [
  {
    id: "free",
    name: "Free",
    monthly: "$0",
    yearly: "$0",
    unit: "",
    sublabel: "Free for everyone",
    highlighted: false,
    features: ["Unlimited members", "2 teams", "250 issues", "Agent workflows", "Cycle insights"],
    cta: "Get started",
  },
  {
    id: "basic",
    name: "Basic",
    monthly: "$12",
    yearly: "$10",
    unit: "per user/month",
    toggleable: true,
    highlighted: false,
    features: ["All Free features +", "5 teams", "Unlimited issues", "Unlimited file uploads", "Admin roles"],
    cta: "Get started",
  },
  {
    id: "business",
    name: "Business",
    monthly: "$20",
    yearly: "$16",
    unit: "per user/month",
    toggleable: true,
    highlighted: true,
    features: ["All Basic features +", "Unlimited teams", "Private teams & guests", "Triage intelligence", "Insights & SLAs"],
    cta: "Get started",
    secondaryCta: "Contact sales",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    monthly: "Custom",
    yearly: "Custom",
    unit: "",
    sublabel: "Annual billing only",
    highlighted: false,
    features: ["All Business features +", "Invoice / PO billing", "SAML & SCIM", "Granular admin controls", "Priority support"],
    cta: "Contact sales",
  },
] as const;

/**
 * 4-column hairline-divided pricing table with interactive #5e6ad2 yearly billing toggle
 * and tabular-nums alignment.
 */
export function PricingColumns({
  onSelectPlan,
}: {
  onSelectPlan?: (tierId: string, annual: boolean) => void;
}) {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="overflow-hidden rounded-[10px] border border-[var(--border,rgba(255,255,255,0.08))] bg-[var(--card,#0f1011)] text-[var(--foreground,#f7f8f8)]">
      <div className="grid grid-cols-1 divide-y divide-[var(--border,rgba(255,255,255,0.08))] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
        {TIERS.map((tier) => {
          const price = annual ? tier.yearly : tier.monthly;
          return (
            <div key={tier.id} className="flex flex-col justify-between p-6">
              <div>
                <h3 className="text-lg font-medium tracking-[-0.015em]">{tier.name}</h3>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="font-mono text-2xl font-medium tabular-nums">{price}</span>
                  {tier.unit && (
                    <span className="text-xs text-[var(--muted-foreground,#8a8f98)]">{tier.unit}</span>
                  )}
                </div>

                <div className="mt-4 border-y border-[var(--border,rgba(255,255,255,0.08))] py-3">
                  {"toggleable" in tier && tier.toggleable ? (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={annual}
                      onClick={() => setAnnual((v) => !v)}
                      className="inline-flex items-center gap-2 text-xs text-[var(--muted-foreground,#8a8f98)] cursor-pointer"
                    >
                      <span
                        className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                          annual ? "bg-[var(--accent,#5e6ad2)]" : "bg-[var(--muted,#191a1b)]"
                        }`}
                      >
                        <span
                          className={`inline-block h-3 w-3 rounded-full bg-white transition-transform ${
                            annual ? "translate-x-3.5" : "translate-x-0.5"
                          }`}
                        />
                      </span>
                      <span>Billed yearly</span>
                    </button>
                  ) : (
                    <span className="text-xs text-[var(--muted-foreground,#8a8f98)]">
                      {"sublabel" in tier ? tier.sublabel : ""}
                    </span>
                  )}
                </div>

                <ul className="mt-4 space-y-2.5 text-xs text-[var(--muted-foreground,#8a8f98)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle
                        className="h-3.5 w-3.5 shrink-0 text-[var(--foreground,#f7f8f8)] opacity-80"
                        weight="fill"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelectPlan?.(tier.id, annual)}
                  className={`flex-1 rounded-full px-4 py-2 text-xs font-medium transition-opacity hover:opacity-90 cursor-pointer ${
                    tier.highlighted
                      ? "bg-[var(--primary,#f7f8f8)] text-[var(--primary-foreground,#08090a)]"
                      : "border border-[var(--border,rgba(255,255,255,0.08))] bg-[var(--secondary,#141516)] text-[var(--foreground,#f7f8f8)]"
                  }`}
                >
                  {tier.cta}
                </button>
                {"secondaryCta" in tier && tier.secondaryCta && (
                  <button
                    type="button"
                    onClick={() => onSelectPlan?.(`${tier.id}-sales`, annual)}
                    className="rounded-full border border-[var(--border,rgba(255,255,255,0.08))] bg-[var(--muted,#191a1b)] px-3.5 py-2 text-xs font-medium text-[var(--foreground,#f7f8f8)] hover:opacity-90 cursor-pointer"
                  >
                    {tier.secondaryCta}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
