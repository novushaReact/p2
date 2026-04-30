# P1 AI Chat Developer Guide

## Build & Dev Commands
- **Dev Server**: `npm run dev`
- **Production Build**: `npm run build`
- **Linting**: `npm run lint`
- **Start Production**: `npm start`

## Technical Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4.0
- **Icons**: Lucide React
- **Markdown**: React Markdown
- **AI SDK**: Vercel AI SDK with modular providers (Ollama, OpenAI, Anthropic)

## Coding Conventions
- **Components**: Functional components in `components/` using TypeScript.
- **Styling**: Use Tailwind 4 utility classes. Prefer modern aesthetics (dark mode, glassmorphism).
- **State**: Use custom hooks (e.g., `useChat.ts`) for complex logic.
- **API**: Server-side logic in `app/api/`. Keep sensitive logic and system prompts on the server.
- **Persistence**: Chat history is synced to `localStorage` under the key `p1_chat_history`.

## Key Files
- `lib/ai.ts`: Modular AI provider configuration.
- `hooks/useChat.ts`: Main hook for chat state and persistence.
- `app/api/chat/route.ts`: Streaming AI response endpoint.
