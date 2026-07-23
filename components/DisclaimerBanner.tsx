import { ShieldAlert } from "lucide-react";

export default function DisclaimerBanner({
  variant = "top",
}: {
  variant?: "top" | "bottom";
}) {
  return (
    <div
      role="note"
      aria-label="Medical disclaimer"
      className={`w-full border-amber-200 bg-amber-50 text-amber-900 ${
        variant === "top" ? "border-b" : "border-t"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-start gap-2.5 px-4 py-2.5 text-sm sm:items-center">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
        <p className="font-medium leading-snug">
          MedRead AI is an educational assistant, not a doctor or pharmacist.
          Always verify prescription details with a healthcare professional.
        </p>
      </div>
    </div>
  );
}
