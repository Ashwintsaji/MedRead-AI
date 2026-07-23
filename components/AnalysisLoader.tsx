"use client";

import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { ANALYSIS_STEPS } from "@/lib/types";

export default function AnalysisLoader() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Purely cosmetic progression — gives the user a sense of motion
    // while the single API call is in flight.
    const timers = [
      setTimeout(() => setActiveStep(1), 1800),
      setTimeout(() => setActiveStep(2), 4000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"
    >
      <div className="mx-auto flex max-w-sm flex-col items-center text-center">
        <Loader2 className="h-9 w-9 animate-spin text-brand-600" aria-hidden="true" />
        <p className="mt-4 text-sm font-medium text-slate-500">
          Analyzing your image
        </p>

        <ul className="mt-6 w-full space-y-3 text-left">
          {ANALYSIS_STEPS.map((step, i) => {
            const isDone = i < activeStep;
            const isActive = i === activeStep;
            return (
              <li key={step} className="flex items-center gap-3">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                    isDone
                      ? "bg-emerald-100 text-emerald-700"
                      : isActive
                      ? "bg-brand-100 text-brand-700"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    i + 1
                  )}
                </span>
                <span
                  className={`text-sm ${
                    isActive
                      ? "animate-pulse-soft font-medium text-slate-900"
                      : isDone
                      ? "text-slate-500 line-through"
                      : "text-slate-400"
                  }`}
                >
                  {step}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
