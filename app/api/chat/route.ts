import { streamText } from "ai";
import { NextRequest } from "next/server";
import { getAIModel, systemPrompt } from "../../../lib/ai";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type IncomingChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(request: NextRequest) {
  try {
    const { messages: rawMessages, model: requestedModel } = await request.json();

    if (!rawMessages || !Array.isArray(rawMessages)) {
      return new Response("messages array is required", { status: 400 });
    }

    // Inject system prompt (Server-side defined, never exposed to client logs unless explicitly sent back)
    const messages: IncomingChatMessage[] = [
      { role: "system", content: systemPrompt },
      ...rawMessages
    ];

    const result = await streamText({
      model: getAIModel(requestedModel),
      messages,
      temperature: 0.7,
    });

    return result.toTextStreamResponse({
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("API Error:", error);
    const message = error instanceof Error ? error.message : "Internal Server Error";
    return new Response(message, { status: 500 });
  }
}

