import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient } from "@/lib/gemini";
import { Type, Schema } from "@google/genai";

const QR_SCANNER_SYSTEM_INSTRUCTION = `
You are an expert cybersecurity QR code scanner and domain safety analyzer.
Your job is to inspect uploaded QR code images, decode the embedded text or URL payload encoded inside the QR matrix, and analyze the destination link for phishing, malware redirects, or credential harvesting risks.

Evaluate the QR code image and return your response ALWAYS in JSON format according to the schema provided.

The 'verdict' must be one of: "SAFE", "SUSPICIOUS", or "MALICIOUS".
The 'riskScore' must be an integer from 0 (completely safe) to 100 (extremely dangerous).
The 'summary' must be a concise safety assessment of the QR code.
The 'indicators' list should contain technical threat flags identified in the decoded link or QR payload.
The 'recommendation' must be a clear action for the user (e.g. Do not scan/open link).
The 'decodedUrl' must contain the exact decoded URL or text string extracted from the QR code.
The 'destination' must contain the final redirect domain or URL destination.
`;

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    verdict: {
      type: Type.STRING,
      enum: ["SAFE", "SUSPICIOUS", "MALICIOUS"],
      description: "Overall security classification of the QR code",
    },
    riskScore: {
      type: Type.INTEGER,
      description: "Risk score between 0 and 100",
    },
    summary: {
      type: Type.STRING,
      description: "Brief safety diagnosis summary",
    },
    indicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "Category of threat indicator (e.g., PHISHING_REDIRECT, TYPOSQUATTING, SUSPICIOUS_DOMAIN)",
          },
          description: {
            type: Type.STRING,
            description: "Specific details about the threat flag",
          },
        },
        required: ["type", "description"],
      },
      description: "List of threat indicators identified in the QR payload",
    },
    recommendation: {
      type: Type.STRING,
      description: "Actionable security recommendation for the user",
    },
    decodedUrl: {
      type: Type.STRING,
      description: "The raw decoded URL or text extracted from the QR matrix",
    },
    destination: {
      type: Type.STRING,
      description: "The final target destination domain or URL",
    },
  },
  required: [
    "verdict",
    "riskScore",
    "summary",
    "indicators",
    "recommendation",
    "decodedUrl",
    "destination",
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
        { error: "QR code image file is required under form field 'image'" },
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
        systemInstruction: QR_SCANNER_SYSTEM_INSTRUCTION,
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
              text: "Decode this QR code image, extract its URL/text payload, and analyze the destination link for security threats.",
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
    console.error("QR Scanner API Error:", error);
    return NextResponse.json(
      { error: "Failed to complete QR code safety scan" },
      { status: 500 }
    );
  }
}
