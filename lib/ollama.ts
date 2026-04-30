import { createOllama } from "ai-sdk-ollama";

export const ollama = createOllama({
  baseURL: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
  apiKey: process.env.OLLAMA_API_KEY,
});
