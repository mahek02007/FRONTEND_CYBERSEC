[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Gemini AI](https://img.shields.io/badge/Gemini%20AI-Flash-8E75B5?style=for-the-badge&logo=google)](https://ai.google.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Hackathon Project](https://img.shields.io/badge/Hackathon-Project-orange?style=for-the-badge)](https://github.com/)

# AI Cyber Safety Advisor

An AI-powered cybersecurity analysis dashboard that evaluates emails, SMS messages, website URLs, screenshots, and QR codes to detect scams, phishing attempts, and malicious content. Powered by Google Gemini, it provides real-time risk scoring, actionable safety tips, and clear explainability for digital threat prevention.

---

## Key Features

- 📧 **Email Threat Analysis**: Identifies phishing indicators, urgent manipulation tactics, spoofed senders, and malicious links within suspicious emails.
- 📱 **SMS Scam Scanning**: Analyzes text messages for smishing tactics, malicious short-links, and fraudulent urgency.
- 🔗 **URL Safety Verification**: Evaluates websites for fake login pages, typosquatting domains, and unsafe redirects.
- 📸 **Screenshot Multimodal Analysis**: Uses Gemini multimodal vision to process uploaded interface screenshots, visual alerts, and suspicious popups.
- 🔳 **QR Code Scanner**: Decodes QR code image uploads using Gemini vision models to analyze embedded URLs for malicious redirects.
- 🤖 **Interactive AI Safety Assistant**: Provides real-time interactive cybersecurity advice, threat evaluation, and incident response guidance.
- 📊 **Security Dashboard & Analytics**: Tracks scan history, threat distribution, and risk levels using interactive visual components.

---

## Demo

- **Live Demo**: [Insert Live Demo Link Here]
- **Demo Video**: [Insert Demo Video Link Here]

---

## Screenshots

*(Placeholders for UI Screenshots)*

- `![Dashboard Overview](path/to/screenshot-overview.png)`
- `![Email & SMS Scanner](path/to/screenshot-scanner.png)`
- `![Multimodal Vision Scanner](path/to/screenshot-vision.png)`

---

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS, Lucide React (Icons)
- **Animations & Visuals**: Framer Motion, Recharts
- **AI Integration**: Google Gemini API (`@google/genai`)
- **Client State**: React Context API & Local Storage

---

## Architecture Overview

```
User
  │
  ▼
Next.js Frontend (React & Tailwind CSS)
  │
  ▼
Next.js Route Handlers (/api/scan/* & /api/assistant/*)
  │
  ▼
Google Gemini API (@google/genai)
  │
  ▼
Threat Analysis Response (Structured JSON / Plain Text)
```

---

## Project Structure

```
AI_CYBERSECURITY_ADVISOR/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── assistant/chat/     # Interactive AI Assistant route
│   │   │   └── scan/
│   │   │       ├── email/          # Email threat analysis route
│   │   │       ├── qr/             # Multimodal QR scanner route
│   │   │       ├── screenshot/     # Multimodal Screenshot scanner route
│   │   │       ├── sms/            # SMS scam scanner route
│   │   │       └── url/            # Website URL scanner route
│   │   ├── dashboard/              # App dashboard views
│   │   ├── globals.css             # Global styles
│   │   ├── layout.tsx              # Root layout
│   │   ├── page.tsx                # Main entry application view
│   │   └── theme-context.tsx       # UI Theme provider
│   ├── components/
│   │   └── dashboard/              # Modular UI components & scanner views
│   └── lib/
│       └── gemini.ts               # GoogleGenAI client configuration
├── .env.local                      # Local environment configuration
├── package.json
└── README.md
```

---

## Installation

```bash
git clone https://github.com/mahek02007/AI_CYBERSECURITY_ADVISOR.git
cd AI_CYBERSECURITY_ADVISOR
npm install
```

---

## Environment Variables

Create a `.env.local` file in the root directory and add your Google Gemini API key:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

---

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Production Build

```bash
npm run build
npm start
```

---

## API Endpoints

| Endpoint               | Method | Input Format                          | Description                                                                   |
| :--------------------- | :----- | :------------------------------------ | :---------------------------------------------------------------------------- |
| `/api/assistant/chat`  | `POST` | `JSON` (`{ message: string }`)        | Interactive AI Cybersecurity Assistant endpoint.                              |
| `/api/scan/url`        | `POST` | `JSON` (`{ url: string }`)            | Analyzes website URLs for phishing and malware risks.                         |
| `/api/scan/sms`        | `POST` | `JSON` (`{ smsText: string }`)        | Scans text messages for smishing and scam indicators.                         |
| `/api/scan/email`      | `POST` | `JSON` (`{ emailText: string }`)      | Evaluates email headers and body text for phishing tactics.                   |
| `/api/scan/screenshot` | `POST` | `multipart/form-data` (`image: File`) | Evaluates uploaded UI screenshots using **Gemini Multimodal Vision**.         |
| `/api/scan/qr`         | `POST` | `multipart/form-data` (`image: File`) | Decodes and scans uploaded QR code images using **Gemini Multimodal Vision**. |


> **Note**: Screenshot and QR code scanning routes utilize Google Gemini's multimodal vision capabilities to analyze image content directly alongside text prompts.

---

## Example Usage

### Analyzing a Suspicious Email

**Request:**
`POST /api/scan/email`

```json
{
  "emailText": "URGENT: Your bank account access will be terminated in 2 hours unless you verify your credentials here: http://secure-bank-login-update.com"
}
```

**Response:**
```json
{
  "verdict": "MALICIOUS",
  "riskScore": 92,
  "summary": "High-risk phishing email attempting credential theft via fake banking URL.",
  "indicators": [
    {
      "type": "FINANCIAL_URGENCY",
      "description": "Uses high-pressure artificial urgency"
    },
    {
      "type": "PHISHING_LINK",
      "description": "Links to an unverified third-party domain mimicking a bank"
    }
  ],
  "recommendation": "Do not click the provided link and report the email as phishing.",
  "senderAnalysis": "Unverified sender domain with spoofing risk.",
  "urgencyLevel": "High"
}
```

---

## Future Improvements

- Custom domain WHOIS and SSL certificate lookup integrations for advanced URL verification.
- Offline rule-based regex fallback pre-filtering for instant offline scam detection.
- Browser extension integration for one-click web page and link safety inspection.
- Automated email header parser to inspect DKIM, SPF, and DMARC alignment.

---