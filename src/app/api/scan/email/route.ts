import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient } from "@/lib/gemini";
import { Type, Schema } from "@google/genai";

const EMAIL_SCANNER_SYSTEM_INSTRUCTION = `
You are an expert cybersecurity email safety scanner.
Your job is to analyze email texts, headers, subjects, and senders for phishing, spoofing, financial fraud, social engineering urgency, and malicious link redirects.

Evaluate the provided email text and return your response ALWAYS in JSON format according to the schema provided.

The 'verdict' must be one of: "SAFE", "SUSPICIOUS", or "MALICIOUS".
The 'riskScore' must be an integer from 0 (completely safe) to 100 (extremely dangerous).
The 'summary' must be a concise overall report summary.
The 'indicators' list should contain technical or behavioral flags found in the email.
The 'recommendation' must be a clear security recommendation for the user.
The 'senderAnalysis' must evaluate sender domain legitimacy or spoofing risks.
The 'urgencyLevel' must be one of: "Low", "Medium", or "High".
`;

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    verdict: {
      type: Type.STRING,
      enum: ["SAFE", "SUSPICIOUS", "MALICIOUS"],
      description: "Overall security classification of the email",
    },
    riskScore: {
      type: Type.INTEGER,
      description: "Risk score between 0 and 100",
    },
    summary: {
      type: Type.STRING,
      description: "Brief summary explaining why the email is safe or dangerous",
    },
    indicators: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: {
            type: Type.STRING,
            description: "Category of threat indicator (e.g., SENDER_SPOOFING, FINANCIAL_URGENCY, PHISHING_LINK)",
          },
          description: {
            type: Type.STRING,
            description: "Specific details about the threat flag",
          },
        },
        required: ["type", "description"],
      },
      description: "List of threat indicators identified in the email",
    },
    recommendation: {
      type: Type.STRING,
      description: "Actionable security recommendation for the user",
    },
    senderAnalysis: {
      type: Type.STRING,
      description: "Detailed analysis of the email sender address and domain reputation",
    },
    urgencyLevel: {
      type: Type.STRING,
      enum: ["Low", "Medium", "High"],
      description: "Level of emotional or psychological urgency detected in the email body",
    },
  },
  required: [
    "verdict",
    "riskScore",
    "summary",
    "indicators",
    "recommendation",
    "senderAnalysis",
    "urgencyLevel",
  ],
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || typeof body.emailText !== "string" || !body.emailText.trim()) {
      return NextResponse.json(
        { error: "emailText string is required in request body" },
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
        systemInstruction: EMAIL_SCANNER_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2,
      },
      contents: [
        {
          role: "user",
          parts: [{ text: `Analyze this email for phishing and scam risks: ${body.emailText.trim()}` }],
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
    console.error("Email Scanner API Error:", error);
    return NextResponse.json(
      { error: "Failed to complete email safety scan" },
      { status: 500 }
    );
  }
}
