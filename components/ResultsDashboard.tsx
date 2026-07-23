"use client";

import { useState } from "react";
import { ScanText, ShieldAlert, CalendarClock } from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import TranscriptionTab from "./tabs/TranscriptionTab";
import SafetyTab from "./tabs/SafetyTab";
import ScheduleTab from "./tabs/ScheduleTab";

type TabKey = "transcription" | "safety" | "schedule";

const TABS: { key: TabKey; label: string; icon: typeof ScanText }[] = [
  { key: "transcription", label: "Transcription & OCR", icon: ScanText },
  { key: "safety", label: "Safety & Contraindications", icon: ShieldAlert },
  { key: "schedule", label: "Daily Schedule", icon: CalendarClock },
];

const riskBadgeClasses: Record<AnalysisResult["overallRiskLevel"], string> = {
  low: "bg-emerald-100 text-emerald-800",
  caution: "bg-amber-100 text-amber-800",
  critical: "bg-red-100 text-red-800",
};

export default function ResultsDashboard({
  result,
  previewUrl,
}: {
  result: AnalysisResult;
  previewUrl: string | null;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("transcription");
  const criticalCount = result.safetyAlerts.filter(
    (a) => a.level === "critical"
  ).length;

  return (
    <div className="animate-slide-up rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Analysis results
          </h2>
          <p className="text-xs text-slate-500">
            Confidence: <span className="font-medium capitalize">{result.confidence}</span>
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${riskBadgeClasses[result.overallRiskLevel]}`}
        >
          {result.overallRiskLevel} risk
          {criticalCount > 0 && ` · ${criticalCount} critical`}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Result sections"
        className="flex gap-1 overflow-x-auto scrollbar-thin border-b border-slate-100 px-3 pt-2"
      >
        {TABS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            role="tab"
            aria-selected={activeTab === key}
            onClick={() => setActiveTab(key)}
            className={`flex shrink-0 items-center gap-1.5 rounded-t-xl px-3.5 py-2.5 text-sm font-medium transition ${
              activeTab === key
                ? "border-b-2 border-brand-600 text-brand-700"
                : "border-b-2 border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <div className="p-5">
        {activeTab === "transcription" && (
          <TranscriptionTab result={result} previewUrl={previewUrl} />
        )}
        {activeTab === "safety" && <SafetyTab result={result} />}
        {activeTab === "schedule" && <ScheduleTab result={result} />}
      </div>
    </div>
  );
}
