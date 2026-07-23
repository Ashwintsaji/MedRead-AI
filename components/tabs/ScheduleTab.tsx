import { Sunrise, Sun, Sunset, Moon, Utensils } from "lucide-react";
import type { AnalysisResult, Medication, TimeSlot } from "@/lib/types";
import PillTag from "@/components/ui/PillTag";

const SLOTS: { key: TimeSlot; label: string; icon: typeof Sunrise }[] = [
  { key: "morning", label: "Morning", icon: Sunrise },
  { key: "noon", label: "Noon", icon: Sun },
  { key: "evening", label: "Evening", icon: Sunset },
  { key: "bedtime", label: "Bedtime", icon: Moon },
];

export default function ScheduleTab({ result }: { result: AnalysisResult }) {
  if (result.medications.length === 0) {
    return (
      <p className="animate-fade-in text-sm text-slate-500">
        No medications were detected, so a schedule can&apos;t be built yet.
      </p>
    );
  }

  return (
    <div className="animate-fade-in grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {SLOTS.map(({ key, label, icon: Icon }) => {
        const meds = result.medications.filter((m) => m.timing.includes(key));
        return (
          <div
            key={key}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold text-slate-800">{label}</h3>
            </div>

            {meds.length === 0 ? (
              <p className="text-xs text-slate-400">Nothing scheduled</p>
            ) : (
              <ul className="space-y-2.5">
                {meds.map((med, i) => (
                  <ScheduleItem key={`${med.name}-${key}-${i}`} med={med} />
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

function ScheduleItem({ med }: { med: Medication }) {
  return (
    <li className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
      <p className="text-sm font-medium text-slate-900">{med.name}</p>
      <p className="text-xs text-slate-500">{med.dosage}</p>
      <div className="mt-1.5 flex flex-wrap gap-1">
        {med.withFood !== null && (
          <PillTag tone={med.withFood ? "green" : "slate"} icon={<Utensils className="h-3 w-3" />}>
            {med.withFood ? "With food" : "Empty stomach"}
          </PillTag>
        )}
      </div>
      {med.instructions && (
        <p className="mt-1 text-xs text-slate-500">{med.instructions}</p>
      )}
    </li>
  );
}
