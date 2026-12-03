import type { ReactNode } from "react";
import { Info, CheckCircle as CheckCircle2, WarningCircle as AlertCircle } from "@phosphor-icons/react";

type Variant = "info" | "verified" | "terracotta";

const VARIANT_MAP: Record<Variant, { box: string; iconColor: string; Icon: typeof Info }> = {
  info: {
    box: "border-[#6a9bcc]/35 bg-[#6a9bcc]/10 text-[#23394f]",
    iconColor: "text-[#6a9bcc]",
    Icon: Info,
  },
  verified: {
    box: "border-[#788c5d]/35 bg-[#788c5d]/10 text-[#2f3b22]",
    iconColor: "text-[#788c5d]",
    Icon: CheckCircle2,
  },
  terracotta: {
    box: "border-[#d97757]/40 bg-[#d97757]/10 text-[#4f2618]",
    iconColor: "text-[#d97757]",
    Icon: AlertCircle,
  },
};

export function EditorialCallout({
  variant = "info",
  title,
  children,
}: {
  variant?: Variant;
  title: string;
  children: ReactNode;
}) {
  const cfg = VARIANT_MAP[variant];
  const Icon = cfg.Icon;
  return (
    <div className={`rounded-[12px] border p-3.5 text-xs ${cfg.box}`}>
      <div className="flex items-center gap-2 font-medium">
        <Icon className={`h-4 w-4 shrink-0 ${cfg.iconColor}`} />
        <span>{title}</span>
      </div>
      <div className="mt-1 pl-6 leading-relaxed opacity-90">{children}</div>
    </div>
  );
}
