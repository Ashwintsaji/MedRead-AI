export type RiskLevel = "low" | "caution" | "critical";
export type TimeSlot = "morning" | "noon" | "evening" | "bedtime";
export type Confidence = "high" | "medium" | "low";

export interface Medication {
  name: string;
  genericName?: string | null;
  dosage: string;
  form?: string | null; // e.g. "tablet", "capsule", "syrup"
  frequency: string; // e.g. "twice daily"
  route?: string | null; // e.g. "oral"
  instructions?: string | null; // e.g. "take with food"
  timing: TimeSlot[];
  withFood: boolean | null;
  durationDays?: number | null;
}

export interface SafetyAlert {
  level: RiskLevel;
  title: string;
  explanation: string;
  relatedMedications: string[];
}

export interface AnalysisResult {
  rawTranscription: string;
  legibilityWarning: string | null;
  medications: Medication[];
  safetyAlerts: SafetyAlert[];
  overallRiskLevel: RiskLevel;
  confidence: Confidence;
  disclaimer: string;
}

export interface AnalyzeRequestBody {
  imageBase64: string;
  mimeType: string;
  allergies?: string;
  otherMedications?: string;
}

export interface AnalyzeErrorResponse {
  error: string;
  code:
    | "NO_IMAGE"
    | "MISSING_API_KEY"
    | "RATE_LIMIT"
    | "UNREADABLE_IMAGE"
    | "MODEL_ERROR"
    | "INVALID_RESPONSE"
    | "UNKNOWN";
}

export const ANALYSIS_STEPS = [
  "Transcribing handwriting...",
  "Checking safety database...",
  "Building schedule...",
] as const;
