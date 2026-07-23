import {
  GoogleGenerativeAI,
  SchemaType,
  type Schema,
} from "@google/generative-ai";
import type { AnalysisResult } from "./types";

const MODEL_NAME = "gemini-3.6-flash";

// Structured Output schema — guarantees the model returns valid, typed JSON.
export const responseSchema: Schema = {
  type: SchemaType.OBJECT,
  properties: {
    rawTranscription: {
      type: SchemaType.STRING,
      description:
        "Best-effort verbatim transcription of all medication-related text visible in the image.",
    },
    legibilityWarning: {
      type: SchemaType.STRING,
      nullable: true,
      description:
        "If the handwriting/label is partially illegible, blurry, or ambiguous, briefly explain what is uncertain. Null if fully legible.",
    },
    medications: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          name: { type: SchemaType.STRING, description: "Brand name as written." },
          genericName: { type: SchemaType.STRING, nullable: true },
          dosage: { type: SchemaType.STRING, description: "e.g. '500 mg'" },
          form: { type: SchemaType.STRING, nullable: true, description: "tablet, capsule, syrup, injection, etc." },
          frequency: { type: SchemaType.STRING, description: "e.g. 'twice daily', 'once at night'" },
          route: { type: SchemaType.STRING, nullable: true, description: "oral, topical, etc." },
          instructions: { type: SchemaType.STRING, nullable: true },
          timing: {
            type: SchemaType.ARRAY,
            items: {
              type: SchemaType.STRING,
              enum: ["morning", "noon", "evening", "bedtime"],
            },
            description: "Which parts of the day this should be taken, inferred from frequency.",
          },
          withFood: {
            type: SchemaType.BOOLEAN,
            nullable: true,
            description: "true if should be taken with food, false if on empty stomach, null if unspecified.",
          },
          durationDays: { type: SchemaType.NUMBER, nullable: true },
        },
        required: ["name", "dosage", "frequency", "timing", "withFood"],
      },
    },
    safetyAlerts: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          level: {
            type: SchemaType.STRING,
            enum: ["low", "caution", "critical"],
          },
          title: { type: SchemaType.STRING },
          explanation: {
            type: SchemaType.STRING,
            description: "Plain, layman-friendly explanation of the concern and why it matters.",
          },
          relatedMedications: {
            type: SchemaType.ARRAY,
            items: { type: SchemaType.STRING },
          },
        },
        required: ["level", "title", "explanation", "relatedMedications"],
      },
    },
    overallRiskLevel: {
      type: SchemaType.STRING,
      enum: ["low", "caution", "critical"],
    },
    confidence: {
      type: SchemaType.STRING,
      enum: ["high", "medium", "low"],
      description: "Confidence in the transcription accuracy.",
    },
  },
  required: [
    "rawTranscription",
    "legibilityWarning",
    "medications",
    "safetyAlerts",
    "overallRiskLevel",
    "confidence",
  ],
};

function buildPrompt(allergies?: string, otherMedications?: string): string {
  return `You are a clinical-pharmacology-aware assistant embedded in a consumer app called "MedRead AI".
A user has uploaded a photo of a handwritten prescription or a pill/medicine bottle label.

Your job, in order:
1. TRANSCRIBE: Carefully read all medication-related text in the image — drug names, dosages (mg/ml/etc.), frequency, and any instructions. If handwriting is ambiguous, make your best clinical inference but flag uncertainty in "legibilityWarning" and lower "confidence" accordingly. Do not invent medications that are not visibly referenced.
2. STRUCTURE: For each medication found, extract dosage, form, frequency, route, and instructions. Infer likely time-of-day slots ("morning", "noon", "evening", "bedtime") from the frequency (e.g. "twice daily" -> morning + evening; "once at night" -> bedtime; "three times a day" -> morning + noon + evening). Infer whether it should be taken with food only if the label/common knowledge for that drug class supports it; otherwise leave withFood as null.
3. SAFETY CHECK: Using general, widely-known pharmacological knowledge, identify:
   - Potential drug-drug interactions between the transcribed medications and any "other current medications" the user listed.
   - Potential allergy conflicts with any allergies the user listed.
   - Common but important warnings for the medications found (e.g. drowsiness, avoid alcohol, avoid grapefruit, contraindicated in certain conditions).
   Classify each alert as "low" (general good-to-know info), "caution" (worth discussing with a pharmacist/doctor), or "critical" (potentially dangerous combination or contraindication requiring prompt professional attention). Explain each in clear, non-technical layman's language — a worried patient should understand it immediately. If you find nothing concerning, still include at least one "low" level informational alert per medication (e.g. general usage note) so the UI has content to show.
4. Assign an "overallRiskLevel" reflecting the single highest-severity alert.

Known user context (may be empty):
- Allergies: ${allergies?.trim() || "None provided"}
- Other current medications: ${otherMedications?.trim() || "None provided"}

Important rules:
- You are not a doctor and this is not a diagnosis. Never tell the user to stop or start a medication; only inform and recommend professional verification.
- If the image contains no readable medication information at all, return an empty "medications" array, set "confidence" to "low", and explain in "legibilityWarning" that the image could not be read.
- Respond ONLY with data matching the required JSON schema — no extra commentary.`;
}

export interface GeminiCallResult {
  ok: true;
  data: AnalysisResult;
}
export interface GeminiCallError {
  ok: false;
  code:
    | "MISSING_API_KEY"
    | "RATE_LIMIT"
    | "UNREADABLE_IMAGE"
    | "MODEL_ERROR"
    | "INVALID_RESPONSE";
  message: string;
}

export async function analyzePrescriptionImage(
  imageBase64: string,
  mimeType: string,
  allergies?: string,
  otherMedications?: string,
  modelName: string = "gemini-3.6-flash"
): Promise<GeminiCallResult | GeminiCallError> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      ok: false,
      code: "MISSING_API_KEY",
      message:
        "The server is missing a GEMINI_API_KEY. Add one to your .env.local file.",
    };
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema,
      temperature: 0.2,
    },
  });

  try {
    const result = await model.generateContent([
      { text: buildPrompt(allergies, otherMedications) },
      {
        inlineData: {
          data: imageBase64,
          mimeType,
        },
      },
    ]);

    const text = result.response.text();
    let parsed: AnalysisResult;
    try {
      parsed = JSON.parse(text) as AnalysisResult;
    } catch {
      return {
        ok: false,
        code: "INVALID_RESPONSE",
        message: "The model returned a response that could not be parsed.",
      };
    }

    if (!parsed.medications || parsed.medications.length === 0) {
      if ((parsed.confidence ?? "low") === "low") {
        return {
          ok: false,
          code: "UNREADABLE_IMAGE",
          message:
            parsed.legibilityWarning ||
            "No medication information could be confidently read from this image. Try a clearer, well-lit photo.",
        };
      }
    }

    parsed.disclaimer =
      "MedRead AI is an educational assistant, not a doctor or pharmacist. Always verify prescription details with a healthcare professional.";

    return { ok: true, data: parsed };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    if (/429|quota|rate/i.test(message)) {
      return {
        ok: false,
        code: "RATE_LIMIT",
        message:
          "The AI service is rate-limited right now. Please wait a moment and try again.",
      };
    }
    return {
      ok: false,
      code: "MODEL_ERROR",
      message: "Something went wrong while analyzing the image. Please try again.",
    };
  }
}
