import type { AnalysisResult } from "@/lib/types";
import AlertCard from "@/components/ui/AlertCard";
import { ShieldCheck } from "lucide-react";

const levelOrder = { critical: 0, caution: 1, low: 2 } as const;

export default function SafetyTab({ result }: { result: AnalysisResult }) {
  const sortedAlerts = [...result.safetyAlerts].sort(
    (a, b) => levelOrder[a.level] - levelOrder[b.level]
  );

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-600">
        <ShieldCheck className="h-4 w-4 shrink-0 text-brand-600" aria-hidden="true" />
        <p>
          Overall assessment:{" "}
          <span className="font-semibold capitalize text-slate-900">
            {result.overallRiskLevel} risk
          </span>{" "}
          — based on the transcribed medications and any allergies or other
          medications you provided.
        </p>
      </div>

      {sortedAlerts.length === 0 ? (
        <p className="text-sm text-slate-500">
          No specific safety concerns were identified.
        </p>
      ) : (
        <div className="space-y-3">
          {sortedAlerts.map((alert, i) => (
            <AlertCard
              key={`${alert.title}-${i}`}
              level={alert.level}
              title={alert.title}
              explanation={alert.explanation}
              relatedMedications={alert.relatedMedications}
            />
          ))}
        </div>
      )}
    </div>
  );
}
