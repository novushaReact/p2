"use client";

import { useCallback, useState, useEffect, useRef } from "react";

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

const STORAGE_KEY = "p1_chat_history";

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [responseText, setResponseText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Hydrate messages from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to hydrate chat history", e);
      }
    }
  }, []);

  // Persist messages to localStorage on change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    localStorage.removeItem(STORAGE_KEY);
    setResponseText("");
    setError(null);
  }, []);

  const stopGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
    }
  }, []);

  const sendMessage = useCallback(
    async (prompt: string, isRetry = false) => {
      if (isLoading && !isRetry) return;

      const trimmedPrompt = prompt.trim();
      if (!trimmedPrompt && !isRetry) return;

      let nextMessages = messages;
      if (!isRetry) {
        nextMessages = [
          ...messages,
          { role: "user", content: trimmedPrompt },
        ];
        setMessages(nextMessages);
      }

      setResponseText("");
      setError(null);
      setIsLoading(true);

      // Setup abort controller
      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: nextMessages }),
          signal: controller.signal,
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(text || `Chat request failed (${res.status})`);
        }

        if (!res.body) throw new Error("Streaming response is not available.");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let accumulated = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          if (value) {
            const chunk = decoder.decode(value, { stream: true });
            accumulated += chunk;
            setResponseText(accumulated);
          }
        }

        setMessages((previous) => [
          ...previous,
          { role: "assistant", content: accumulated },
        ]);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          console.log("Fetch aborted");
        } else {
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      } finally {
        setIsLoading(false);
        abortControllerRef.current = null;
      }
    },
    [isLoading, messages]
  );

  return {
    messages,
    responseText,
    error,
    isLoading,
    sendMessage,
    clearMessages,
    stopGeneration,
  } as const;
}

