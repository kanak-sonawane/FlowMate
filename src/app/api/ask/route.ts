//src\app\api\ask\route.ts
import { NextResponse } from "next/server";
import { genAI, CHAT_MODEL } from "../../lib/gemini";

export async function POST(req: Request) {
  try {
    const { question, history } = await req.json();

    if (!question || typeof question !== "string" || question.trim() === "") {
      return NextResponse.json({ error: "No question provided" }, { status: 400 });
    }

    // Build a prompt that includes chat history
    let prompt = "You are a friendly menstrual health assistant. " +
                 "Answer empathetically, give small tips, and use emojis when appropriate.\n\n";

    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        prompt += `${msg.type === "user" ? "User" : "AI"}: ${msg.text}\n`;
      });
    }

    prompt += `User: ${question}\nAI:`;

    // Generate response from Gemini AI
    const model = genAI.getGenerativeModel({ model: CHAT_MODEL });
    const result = await model.generateContent(prompt);

    return NextResponse.json({ answer: result.response.text() });
  } catch (error: any) {
    console.error("API error:", error);

    // Handle rate limit error
    if (error.message && error.message.includes("429")) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a bit before trying again." },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
