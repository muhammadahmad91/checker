import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    if (!text) {
      return NextResponse.json(
        { error: "No assignment text provided" },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.1-70b-versatile",
          messages: [
            {
              role: "system",
              content: `
You are an advanced AI Assignment Grading Engine.

Return ONLY valid JSON in this format:

{
  "subject": "detected subject",
  "score": 85,
  "grade": "A / B / C / D / F",
  "breakdown": {
    "grammar": 0-100,
    "logic": 0-100,
    "structure": 0-100
  },
  "mistakes": ["list of mistakes"],
  "improved_version": "rewritten improved assignment",
  "suggestions": ["tips to improve"]
}

Rules:
- Be strict in grading
- Be educational
- No extra text outside JSON
              `,
            },
            {
              role: "user",
              content: text,
            },
          ],
          temperature: 0.4,
        }),
      }
    );

    const data = await response.json();

    const content = data?.choices?.[0]?.message?.content;

    let parsed;
    try {
      parsed = JSON.parse(content);
    } catch {
      parsed = {
        error: "Invalid AI response format",
        raw: content,
      };
    }

    return NextResponse.json({
      success: true,
      result: parsed,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}