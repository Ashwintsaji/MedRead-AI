"use client";

import { useCallback, useMemo, useState } from "react";
import { Camera, Upload, Sparkles, RotateCcw, AlertCircle } from "lucide-react";
import Hero from "@/components/Hero";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import ImageUploader from "@/components/ImageUploader";
import CameraCapture from "@/components/CameraCapture";
import ContextInputs from "@/components/ContextInputs";
import AnalysisLoader from "@/components/AnalysisLoader";
import ResultsDashboard from "@/components/ResultsDashboard";
import type { AnalysisResult, AnalyzeErrorResponse } from "@/lib/types";

type InputMode = "upload" | "camera";
type Status = "idle" | "loading" | "success" | "error";

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Strip the "data:<mime>;base64," prefix.
      resolve(result.split(",")[1] ?? "");
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}

export default function HomePage() {
  const [mode, setMode] = useState<InputMode>("upload");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [allergies, setAllergies] = useState("");
  const [otherMedications, setOtherMedications] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const isBusy = status === "loading";

  const handleFileSelected = useCallback((selected: File) => {
    setFile(selected);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(selected);
    });
    setResult(null);
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  const handleClear = useCallback(() => {
    setFile(null);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setResult(null);
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  const handleReset = useCallback(() => {
    handleClear();
    setAllergies("");
    setOtherMedications("");
  }, [handleClear]);

  const handleAnalyze = useCallback(async () => {
    if (!file) return;
    setStatus("loading");
    setErrorMessage(null);

    try {
      const imageBase64 = await fileToBase64(file);
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64,
          mimeType: file.type,
          allergies,
          otherMedications,
        }),
      });

      if (!res.ok) {
        const errBody: AnalyzeErrorResponse = await res.json().catch(() => ({
          error: "Something went wrong. Please try again.",
          code: "UNKNOWN",
        }));
        setErrorMessage(errBody.error);
        setStatus("error");
        return;
      }

      const data: AnalysisResult = await res.json();
      setResult(data);
      setStatus("success");
    } catch {
      setErrorMessage(
        "Couldn't reach the analysis service. Check your connection and try again."
      );
      setStatus("error");
    }
  }, [file, allergies, otherMedications]);

  const analyzeDisabled = useMemo(
    () => !file || isBusy,
    [file, isBusy]
  );

  return (
    <main className="min-h-screen">
      <DisclaimerBanner variant="top" />
      <Hero />

      <section className="mx-auto max-w-3xl px-4 pb-20">
        {status !== "success" && (
          <div className="space-y-5">
            <div
              role="tablist"
              aria-label="Choose image input method"
              className="mx-auto flex w-fit gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm"
            >
              <ModeButton
                active={mode === "upload"}
                onClick={() => setMode("upload")}
                icon={<Upload className="h-4 w-4" aria-hidden="true" />}
                label="Upload"
                disabled={isBusy}
              />
              <ModeButton
                active={mode === "camera"}
                onClick={() => setMode("camera")}
                icon={<Camera className="h-4 w-4" aria-hidden="true" />}
                label="Camera"
                disabled={isBusy}
              />
            </div>

            {mode === "upload" || previewUrl ? (
              <ImageUploader
                previewUrl={previewUrl}
                onFileSelected={handleFileSelected}
                onClear={handleClear}
                disabled={isBusy}
              />
            ) : (
              <CameraCapture
                onCapture={handleFileSelected}
                onClose={() => setMode("upload")}
              />
            )}

            <ContextInputs
              allergies={allergies}
              otherMedications={otherMedications}
              onAllergiesChange={setAllergies}
              onOtherMedicationsChange={setOtherMedications}
              disabled={isBusy}
            />

            {status === "error" && errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p>{errorMessage}</p>
              </div>
            )}

            {status === "loading" ? (
              <AnalysisLoader />
            ) : (
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={analyzeDisabled}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-200 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Analyze prescription
              </button>
            )}
          </div>
        )}

        {status === "success" && result && (
          <div className="space-y-4">
            <ResultsDashboard result={result} previewUrl={previewUrl} />
            <button
              type="button"
              onClick={handleReset}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Analyze another image
            </button>
          </div>
        )}
      </section>

      <DisclaimerBanner variant="bottom" />
    </main>
  );
}

function ModeButton({
  active,
  onClick,
  icon,
  label,
  disabled,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
        active
          ? "bg-brand-600 text-white shadow-sm"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
