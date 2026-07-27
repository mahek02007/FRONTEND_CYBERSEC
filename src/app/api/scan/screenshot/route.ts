import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient } from "@/lib/gemini";
import { Type, Schema } from "@google/genai";

const SCREENSHOT_SCANNER_SYSTEM_INSTRUCTION = `
You are an expert cybersecurity visual OCR and scam detection engine.
Your job is to analyze uploaded screenshot images of websites, mobile screens, emails, login forms, or wallet popups.

Perform OCR to extract all visible text from the screenshot, and inspect the graphic layout for phishing markers, spoofed branding, credential theft forms, urgent warning banners, or fake system popups.

Evaluate the image and return your response ALWAYS in JSON format according to the schema provided.

The 'verdict' must be one of: "SAFE", "SUSPICIOUS", or "MALICIOUS".
The 'riskScore' must be an integer from 0 (completely safe) to 100 (extremely dangerous).
The 'summary' must be a concise visual safety diagnosis.
The 'indicators' list should contain technical or visual threat flags found in the screenshot.
The 'recommendation' must be a clear security recommendation for the user.
The 'extractedText' must contain all readable text extracted from the screenshot via visual OCR.
`;

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    verdict: {
      type: Type.STRING,
      enum: ["SAFE", "SUSPICIOUS", "MALICIOUS"],
      description: "Overall security classification of the screenshot",
    },
    riskScore: {
      type: Type.INTEGER,
      description: "Risk score between 0 and 100",
    },
    summary: {
      type: Type.STRING,
      description: "Brief visual threat diagnosis summary",
    },
    indicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "Category of threat indicator (e.g., SEED_PHRASE_THEFT, BRAND_IMPERSONATION, FAKE_POPUP)",
          },
          description: {
            type: Type.STRING,
            description: "Specific details about the visual threat flag",
          },
        },
        required: ["type", "description"],
      },
      description: "List of visual and textual threat flags found in the screenshot",
    },
    recommendation: {
      type: Type.STRING,
      description: "Actionable security recommendation for the user",
    },
    extractedText: {
      type: Type.STRING,
      description: "Extracted text content from the image (OCR output)",
    },
  },
  required: [
    "verdict",
    "riskScore",
    "summary",
    "indicators",
    "recommendation",
    "extractedText",
  ],
};

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData().catch(() => null);

    if (!formData) {
      return NextResponse.json(
        { error: "Invalid multipart/form-data request" },
        { status: 400 }
      );
    }

    const file = formData.get("image") as File | null;
    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "Image file is required under form field 'image'" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const base64Image = buffer.toString("base64");
    const mimeType = file.type || "image/png";

    let ai;
    try {
      ai = getGeminiClient();
    } catch (envError: any) {
      console.error("Gemini Client Init Error:", envError.message);
      return NextResponse.json(
        { error: "Server AI configuration missing (GEMINI_API_KEY)" },
        { status: 500 }
      );
    }

    const response = await ai.models.generateContent({
      model: "gemini-flash-latest",
      config: {
        systemInstruction: SCREENSHOT_SCANNER_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
      contents: [
        {
          role: "user",
          parts: [
            {
              inlineData: {
                data: base64Image,
                mimeType: mimeType,
              },
            },
            {
              text: "Perform OCR text extraction and analyze this screenshot for phishing or scam threats.",
            },
          ],
        },
      ],
    });

    const replyText = response.text;
    if (!replyText) {
      return NextResponse.json(
        { error: "No response received from AI model" },
        { status: 500 }
      );
    }

    const parsedResult = JSON.parse(replyText);
    return NextResponse.json(parsedResult, { status: 200 });
  } catch (error: any) {
    console.error("Screenshot Scanner API Error:", error);
    return NextResponse.json(
      { error: "Failed to complete screenshot scan" },
      { status: 500 }
    );
  }
}
