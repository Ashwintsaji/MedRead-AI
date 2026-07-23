import type { ReactNode } from "react";

type Tone = "brand" | "slate" | "green" | "amber" | "red";

const toneClasses: Record<Tone, string> = {
  brand: "bg-brand-100 text-brand-800 border-brand-200",
  slate: "bg-slate-100 text-slate-700 border-slate-200",
  green: "bg-emerald-100 text-emerald-800 border-emerald-200",
  amber: "bg-amber-100 text-amber-800 border-amber-200",
  red: "bg-red-100 text-red-800 border-red-200",
};

export default function PillTag({
  children,
  tone = "slate",
  icon,
}: {
  children: ReactNode;
  tone?: Tone;
  icon?: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${toneClasses[tone]}`}
    >
      {icon}
      {children}
    </span>
  );
}
