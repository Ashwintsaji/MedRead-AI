# MedRead AI

A clean, accessible web app that reads handwritten prescriptions or pill
bottle photos, runs a grounded safety check, and builds a visual daily
medication schedule — powered by Gemini.

> ⚠️ **MedRead AI is an educational assistant, not a doctor or pharmacist.
> Always verify prescription details with a healthcare professional.**

## Tech stack

- **Next.js 14** (App Router, Client Components for camera/upload)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** icons
- **`@google/generative-ai`** — official Google Gen AI SDK, using
  Structured Outputs (`responseSchema`) so Gemini always returns valid,
  typed JSON

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey).

3. Copy the env example and add your key:

   ```bash
   cp .env.local.example .env.local
   # then edit .env.local and set GEMINI_API_KEY
   ```

4. Run the dev server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## How it works

1. **Input** — The user uploads an image (drag-and-drop or file picker) or
   captures one live via the device camera (`components/CameraCapture.tsx`,
   `components/ImageUploader.tsx`). Optional allergy / current-medication
   context can be added via an accordion (`components/ContextInputs.tsx`).
2. **Analysis** — The client base64-encodes the image and POSTs it to
   `app/api/analyze/route.ts`, which calls Gemini
   (`gemini-1.5-flash`) with a strict `responseSchema` defined in
   `lib/gemini.ts`. The prompt instructs the model to transcribe the
   image, structure each medication (dosage, frequency, inferred timing),
   and run a grounded safety check against any allergies/medications the
   user supplied.
3. **Results** — `components/ResultsDashboard.tsx` renders three tabs:
   - **Transcription & OCR** — raw text + structured medication pill tags
   - **Safety & Contraindications** — color-coded alert cards
     (green/yellow/red)
   - **Daily Schedule** — a Morning / Noon / Evening / Bedtime grid

## Notes on the AI model

- Uses `gemini-1.5-flash` by default (fast, free-tier friendly). Swap the
  `MODEL_NAME` constant in `lib/gemini.ts` to `gemini-2.0-flash` if you
  have access to it on your API key.
- Structured Outputs (`responseSchema`) guarantee the response always
  matches the `AnalysisResult` TypeScript type — no fragile regex/JSON
  parsing of free-form text.
- Error handling covers: missing API key, rate limiting (HTTP 429),
  unreadable/blurry images (model reports low confidence and no
  medications found), and generic model failures — each surfaced as a
  friendly, actionable message in the UI.

## Project structure

```
app/
  api/analyze/route.ts   # Server route calling Gemini
  layout.tsx
  page.tsx                # Main client page: state machine + composition
  globals.css
components/
  Hero.tsx
  DisclaimerBanner.tsx
  ImageUploader.tsx
  CameraCapture.tsx
  ContextInputs.tsx
  AnalysisLoader.tsx
  ResultsDashboard.tsx
  tabs/
    TranscriptionTab.tsx
    SafetyTab.tsx
    ScheduleTab.tsx
  ui/
    PillTag.tsx
    AlertCard.tsx
lib/
  types.ts
  gemini.ts
```

## Disclaimer

This project is for educational/demo purposes. It is **not** a medical
device and must not be used as a substitute for professional medical or
pharmacist advice.
