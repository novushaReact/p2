// lib/ai/ollama.ts
import { createOllama } from 'ai-sdk-ollama'

export const ollama = createOllama({
  baseURL: process.env.OLLAMA_BASE_URL || 'http://localhost:11434', // ← Removed /v1
})

export const ollamaModel = ollama(process.env.OLLAMA_MODEL || 'mistral:latest')