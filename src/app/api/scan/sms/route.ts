import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient } from "@/lib/gemini";
import { Type, Schema } from "@google/genai";

const SMS_SCANNER_SYSTEM_INSTRUCTION = `
You are an expert cybersecurity SMS smishing safety scanner.
Your job is to analyze SMS message texts and sender details for scam indicators, smishing attempts, fake package delivery holds, urgent bank/OTP requests, and suspicious links.

Evaluate the provided SMS text and return your response ALWAYS in JSON format according to the schema provided.

The 'verdict' must be one of: "SAFE", "SUSPICIOUS", or "MALICIOUS".
The 'riskScore' must be an integer from 0 (completely safe) to 100 (extremely dangerous).
The 'summary' must be a concise explanation of the overall SMS threat assessment.
The 'indicators' list should contain technical or behavioral flags found in the message text.
The 'recommendation' must be a clear action for the user (e.g. Block sender, Do not click link).
`;

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    verdict: {
      type: Type.STRING,
      enum: ["SAFE", "SUSPICIOUS", "MALICIOUS"],
      description: "Overall security classification of the SMS message",
    },
    riskScore: {
      type: Type.INTEGER,
      description: "Risk score between 0 and 100",
    },
    summary: {
      type: Type.STRING,
      description: "Brief summary explaining why the SMS message is safe or suspicious",
    },
    indicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "Category of threat indicator (e.g., SMISHING_LINK, URGENCY_PRESSURE, IMPERSONATION)",
          },
          description: {
            type: Type.STRING,
            description: "Specific details about the threat flag found in the SMS",
          },
        },
        required: ["type", "description"],
      },
      description: "List of threat indicators identified in the SMS",
    },
    recommendation: {
      type: Type.STRING,
      description: "Actionable security recommendation for the user",
    },
  },
  required: ["verdict", "riskScore", "summary", "indicators", "recommendation"],
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || typeof body.smsText !== "string" || !body.smsText.trim()) {
      return NextResponse.json(
        { error: "smsText string is required in request body" },
        { status: 400 }
      );
    }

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
        systemInstruction: SMS_SCANNER_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
      contents: [
        {
          role: "user",
          parts: [{ text: `Analyze this SMS text message for cybersecurity/smishing threats: ${body.smsText.trim()}` }],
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
    console.error("SMS Scanner API Error:", error);
    return NextResponse.json(
      { error: "Failed to complete SMS safety scan" },
      { status: 500 }
    );
  }
}
