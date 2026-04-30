<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Agent Rules

- **AI Providers**: Always use the `getAIModel()` utility from `@/lib/ai` to support multi-provider swapping.
- **System Prompts**: Never hardcode system prompts in the client. Inject them in the API route.
- **Persistence**: Ensure any new chat features respect the `localStorage` sync logic in `useChat.ts`.
- **Styling**: Stick to the dark-themed, professional aesthetic defined in `globals.css`. Use `animate-slide-up` for new UI elements.
- **Hydration**: Use `suppressHydrationWarning` on root layout tags to avoid browser extension interference.
