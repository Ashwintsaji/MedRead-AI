import { Stethoscope, ScanText, ShieldCheck, CalendarClock } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
      <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:pb-14 sm:pt-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-200">
            <Stethoscope className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Read, check, and schedule your{" "}
            <span className="text-brand-600">prescriptions</span> with AI
          </h1>
          <p className="mt-4 text-balance text-base text-slate-600 sm:text-lg">
            Snap a photo of a handwritten prescription or pill bottle.
            MedRead AI transcribes it, flags potential safety concerns, and
            builds a clear daily schedule — in seconds.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          <FeaturePill
            icon={<ScanText className="h-5 w-5" aria-hidden="true" />}
            title="Accurate transcription"
            description="Gemini-powered OCR for handwriting and labels"
          />
          <FeaturePill
            icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
            title="Safety grounded"
            description="Flags interactions, allergies, and warnings"
          />
          <FeaturePill
            icon={<CalendarClock className="h-5 w-5" aria-hidden="true" />}
            title="Visual schedule"
            description="Morning, noon, evening, and bedtime view"
          />
        </div>
      </div>
    </section>
  );
}

function FeaturePill({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </div>
  );
}
