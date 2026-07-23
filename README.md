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

Here is a complete, production-ready `README.md` tailored specifically for your repository (`Ashwintsaji/MedRead-AI`).

You can create a file named `README.md` in the root of your project, paste this content, and commit it to GitHub.

---

# MedRead AI 💊✨

> **Multimodal Prescription OCR & Grounded Safety Checker**  
> An intelligent healthcare assistant that transcribes handwritten prescriptions, flags potential drug-drug interactions, and generates visual daily intake schedules using the Gemini API.

---

## 📌 Overview

Handwritten medical prescriptions are notoriously difficult for patients to read, often leading to missed dosages, incorrect timing, or unaddressed drug interactions. 

**MedRead AI** solves this problem by allowing users to upload or capture images of handwritten prescriptions and pill bottle labels. Leveraging **Gemini Flash**, the app transcribes the text, runs a clinical safety check against user allergies and existing medications, and organizes everything into a clear, visual daily schedule.

---

## ✨ Key Features

* 📷 **Multimodal OCR Extraction:** Accurately reads and transcribes sloppy handwriting and complex pill bottle labels.
* 🛡️ **Grounded Safety Checks:** Analyzes extracted medications against known user allergies and other prescriptions to highlight contraindications and warnings in plain language.
* 📅 **Visual Intake Timeline:** Automatically maps out daily dosages into an intuitive visual grid (**Morning**, **Noon**, **Evening**, **Bedtime**) with dietary instructions (e.g., *"Take with food"*).
* ⚡ **Structured JSON Outputs:** Uses Gemini's schema enforcement (`responseSchema`) for fast, reliable, and type-safe UI rendering.
* 🔒 **Privacy-First & Secure:** No sensitive medical records or API keys are stored permanently on public servers.

---

## 🛠️ Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router, Server Actions, & Route Handlers)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **AI Model:** Google Gen AI SDK (`gemini-3.6-flash` / `gemini-2.0-flash`)
* **Deployment:** [AWS Amplify](https://aws.amazon.com/amplify/) / [Vercel](https://vercel.com)

---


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


## 🚀 Getting Started Locally

Follow these steps to set up and run MedRead AI on your local machine:

### Prerequisites

* **Node.js** v18.x or higher
* **npm**, **yarn**, or **pnpm**
* A free **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the Repository

```bash
git clone [https://github.com/Ashwintsaji/MedRead-AI.git](https://github.com/Ashwintsaji/MedRead-AI.git)
cd MedRead-AI

```

### 2. Install Dependencies

```bash
npm install

```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```bash
touch .env.local

```

Add your Gemini API key to `.env.local`:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here

```

### 4. Run the Development Server

```bash
npm run dev

```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## ⚙️ How It Works

```
  [User Uploads Image]
          │
          ▼
  [Next.js API Route (/api/analyze)]
          │
          ▼
  [Gemini Flash API (Structured Output)]
  ├── 1. Transcribe handwriting (Sig, dosage, frequency)
  ├── 2. Evaluate drug interactions & contraindications
  └── 3. Formulate daily schedule (Morning / Noon / Evening / Bedtime)
          │
          ▼
  [Interactive UI Dashboard]

```

---

## 🌐 Deployment

MedRead AI is ready for zero-config deployment on **AWS Amplify** or **Vercel**:

1. Push your repository to GitHub.
2. Connect your repo in **AWS Amplify Hosting** or **Vercel**.
3. Add `GEMINI_API_KEY` to the platform's **Environment Variables** settings.
4. Click **Deploy**.

---

## ⚠️ Medical Disclaimer

> **IMPORTANT:** MedRead AI is an educational and portfolio tool designed for informational purposes only. It is **not** a doctor, pharmacist, or official diagnostic tool. Always consult a qualified healthcare professional or pharmacist before making any decisions regarding medication, dosage, or medical treatments.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👨‍💻 Author

**Ashwin T Saji**

* GitHub: [@Ashwintsaji](https://www.google.com/search?q=https://github.com/Ashwintsaji)

```

