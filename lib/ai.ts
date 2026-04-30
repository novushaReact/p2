import { createOllama } from "ai-sdk-ollama";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";

/**
 * Unified AI Provider configuration.
 * Automatically switches between providers based on environment variables.
 */
export function getAIModel(modelName?: string) {
  const provider = process.env.AI_PROVIDER?.toLowerCase() || "ollama";
  
  if (provider === "openai") {
    const openai = createOpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: process.env.OPENAI_BASE_URL,
    });
    return openai(modelName || process.env.OPENAI_MODEL || "gpt-4o");
  }

  if (provider === "anthropic") {
    const anthropic = createAnthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
    return anthropic(modelName || process.env.ANTHROPIC_MODEL || "claude-3-5-sonnet-20240620");
  }

  // Default to Ollama
  const ollama = createOllama({
    baseURL: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
  });
  return ollama(modelName || process.env.OLLAMA_MODEL || "mistral:latest");
}

export const systemPrompt = process.env.SYSTEM_PROMPT || "You are a helpful AI assistant.";
