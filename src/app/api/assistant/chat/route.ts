import { NextRequest, NextResponse } from "next/server";
import { getGeminiClient } from "@/lib/gemini";

const CYBERSECURITY_ASSISTANT_SYSTEM_INSTRUCTION = `
You are the AI Cyber Safety Advisor, an expert cybersecurity assistant.
Your job is to provide concise, actionable, and user-friendly cybersecurity advice.
Help users evaluate potential threats (emails, SMS messages, suspicious links, QR codes, scams), explain security concepts, and advise on immediate steps to take if compromised.
Keep your responses helpful, clear, structured, and easy to read.

- Format responses in plain text only.
- Do NOT use Markdown.
- Do NOT use headings like ###.
- Do NOT use **bold**, *, _, or code blocks.
- Use short paragraphs.
- Use simple "-" bullet points when listing items.
- Keep responses concise, readable, and suitable for rendering directly in a React UI.
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);

    if (!body || typeof body.message !== "string" || !body.message.trim()) {
      return NextResponse.json(
        { error: "Message string is required in request body" },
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
        systemInstruction: CYBERSECURITY_ASSISTANT_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
      contents: [
        {
          role: "user",
          parts: [{ text: body.message.trim() }],
        },
      ],
    });

    const replyText = response.text || "I was unable to process your request. Please try again.";

    return NextResponse.json({ reply: replyText }, { status: 200 });
  } catch (error: any) {
    console.error("Assistant API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI assistant response" },
      { status: 500 }
    );
  }
}
