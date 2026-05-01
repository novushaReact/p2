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

    const messages: IncomingChatMessage[] = rawMessages;

    const result = await streamText({
      model: getAIModel(requestedModel),
      system: systemPrompt,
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
    
    let errorMessage = "Internal Server Error";
    if (error instanceof Error) {
      if (error.message.includes("ECONNREFUSED")) {
        errorMessage = "Ollama is not running. Please start the Ollama application on your computer.";
      } else {
        errorMessage = error.message;
      }
    }
    
    return new Response(errorMessage, { status: 500 });
  }
}


