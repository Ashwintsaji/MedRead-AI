"use client";

import { useState, useId } from "react";
import { ChevronDown, ClipboardList } from "lucide-react";

export default function ContextInputs({
  allergies,
  otherMedications,
  onAllergiesChange,
  onOtherMedicationsChange,
  disabled,
}: {
  allergies: string;
  otherMedications: string;
  onAllergiesChange: (v: string) => void;
  onOtherMedicationsChange: (v: string) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-left"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-slate-800">
          <ClipboardList className="h-4 w-4 text-brand-600" aria-hidden="true" />
          Add allergies & current medications
          <span className="font-normal text-slate-400">(optional, improves accuracy)</span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={panelId} className="animate-fade-in space-y-4 border-t border-slate-100 px-4 pb-4 pt-4">
          <div>
            <label
              htmlFor="allergies"
              className="mb-1.5 block text-xs font-medium text-slate-600"
            >
              Known allergies
            </label>
            <input
              id="allergies"
              type="text"
              disabled={disabled}
              value={allergies}
              onChange={(e) => onAllergiesChange(e.target.value)}
              placeholder="e.g. Penicillin, Sulfa drugs"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
          <div>
            <label
              htmlFor="other-meds"
              className="mb-1.5 block text-xs font-medium text-slate-600"
            >
              Other current medications
            </label>
            <input
              id="other-meds"
              type="text"
              disabled={disabled}
              value={otherMedications}
              onChange={(e) => onOtherMedicationsChange(e.target.value)}
              placeholder="e.g. Metformin 500mg, Aspirin 75mg"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
