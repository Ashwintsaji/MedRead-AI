import { NextRequest, NextResponse } from "next/server";
import { analyzePrescriptionImage } from "@/lib/gemini";
import type { AnalyzeErrorResponse, AnalyzeRequestBody } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: NextRequest) {
  let body: AnalyzeRequestBody;
  try {
    body = await req.json();
  } catch {
    return errorResponse("Invalid request body.", "UNKNOWN", 400);
  }

  const { imageBase64, mimeType, allergies, otherMedications } = body;

  if (!imageBase64 || !mimeType) {
    return errorResponse("No image was provided.", "NO_IMAGE", 400);
  }

  if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
    return errorResponse(
      "Unsupported image format. Please upload a JPG, PNG, or WEBP image.",
      "UNREADABLE_IMAGE",
      400
    );
  }

  // Rough size guard (base64 is ~1.37x binary size); cap around 8MB binary.
  if (imageBase64.length > 11_000_000) {
    return errorResponse(
      "Image is too large. Please upload an image under 8MB.",
      "UNREADABLE_IMAGE",
      413
    );
  }

  const result = await analyzePrescriptionImage(
    imageBase64,
    mimeType,
    allergies,
    otherMedications,
    "gemini-3.6-flash"
  );

  if (!result.ok) {
    const statusMap: Record<string, number> = {
      MISSING_API_KEY: 500,
      RATE_LIMIT: 429,
      UNREADABLE_IMAGE: 422,
      MODEL_ERROR: 502,
      INVALID_RESPONSE: 502,
    };
    return errorResponse(
      result.message,
      result.code,
      statusMap[result.code] ?? 500
    );
  }

  return NextResponse.json(result.data, { status: 200 });
}

function errorResponse(
  message: string,
  code: AnalyzeErrorResponse["code"],
  status: number
) {
  return NextResponse.json<AnalyzeErrorResponse>(
    { error: message, code },
    { status }
  );
}
