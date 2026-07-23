import { AlertCircle, Pill } from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import PillTag from "@/components/ui/PillTag";

export default function TranscriptionTab({
  result,
  previewUrl,
}: {
  result: AnalysisResult;
  previewUrl: string | null;
}) {
  return (
    <div className="grid animate-fade-in gap-6 lg:grid-cols-2">
      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-700">
          Source image
        </h3>
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewUrl}
            alt="Uploaded prescription"
            className="w-full rounded-2xl border border-slate-200 bg-slate-100 object-contain shadow-sm"
          />
        ) : (
          <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-200 text-sm text-slate-400">
            No image preview available
          </div>
        )}

        {result.legibilityWarning && (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <p>{result.legibilityWarning}</p>
          </div>
        )}
      </div>

      <div>
        <h3 className="mb-2 text-sm font-semibold text-slate-700">
          Extracted text
        </h3>
        <div className="whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
          {result.rawTranscription || "No text could be transcribed."}
        </div>

        <h3 className="mb-2 mt-5 text-sm font-semibold text-slate-700">
          Detected medications
        </h3>
        {result.medications.length === 0 ? (
          <p className="text-sm text-slate-500">No medications detected.</p>
        ) : (
          <div className="space-y-3">
            {result.medications.map((med, i) => (
              <div
                key={`${med.name}-${i}`}
                className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                    <Pill className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <p className="font-semibold text-slate-900">{med.name}</p>
                  {med.genericName && (
                    <span className="text-xs text-slate-400">
                      ({med.genericName})
                    </span>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <PillTag tone="brand">{med.dosage}</PillTag>
                  <PillTag tone="slate">{med.frequency}</PillTag>
                  {med.form && <PillTag tone="slate">{med.form}</PillTag>}
                  {med.withFood !== null && (
                    <PillTag tone={med.withFood ? "green" : "slate"}>
                      {med.withFood ? "With food" : "Empty stomach"}
                    </PillTag>
                  )}
                </div>
                {med.instructions && (
                  <p className="mt-2 text-sm text-slate-600">
                    {med.instructions}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
