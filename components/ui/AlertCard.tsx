import { CheckCircle2, AlertTriangle, OctagonAlert } from "lucide-react";
import type { RiskLevel } from "@/lib/types";
import PillTag from "./PillTag";

const config: Record<
  RiskLevel,
  {
    icon: typeof CheckCircle2;
    label: string;
    card: string;
    iconWrap: string;
    tone: "green" | "amber" | "red";
  }
> = {
  low: {
    icon: CheckCircle2,
    label: "Low risk",
    card: "border-emerald-200 bg-emerald-50",
    iconWrap: "bg-emerald-100 text-emerald-700",
    tone: "green",
  },
  caution: {
    icon: AlertTriangle,
    label: "Caution",
    card: "border-amber-200 bg-amber-50",
    iconWrap: "bg-amber-100 text-amber-700",
    tone: "amber",
  },
  critical: {
    icon: OctagonAlert,
    label: "Critical",
    card: "border-red-300 bg-red-50",
    iconWrap: "bg-red-100 text-red-700",
    tone: "red",
  },
};

export default function AlertCard({
  level,
  title,
  explanation,
  relatedMedications,
}: {
  level: RiskLevel;
  title: string;
  explanation: string;
  relatedMedications: string[];
}) {
  const c = config[level];
  const Icon = c.icon;

  return (
    <div
      role="alert"
      className={`animate-slide-up rounded-2xl border p-4 shadow-sm ${c.card}`}
    >
      <div className="flex items-start gap-3">
        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${c.iconWrap}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-semibold text-slate-900">{title}</h4>
            <PillTag tone={c.tone}>{c.label}</PillTag>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
            {explanation}
          </p>
          {relatedMedications.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {relatedMedications.map((med) => (
                <PillTag key={med} tone="slate">
                  {med}
                </PillTag>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
