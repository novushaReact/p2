// scripts/test-ollama.ts
import { generateText } from 'ai'
// Using relative import to avoid path-alias resolution quirks in standalone scripts
import { ollamaModel } from '../lib/ai/ollama'

async function testOllama() {
  console.log('🔍 Testing Ollama connection via Vercel AI SDK...')
  
  try {
    const { text } = await generateText({
      model: ollamaModel,
      prompt: 'Say "Ollama connected!" in exactly 3 words.',
    })
    
    console.log('✅ Ollama response:', text)
    console.log('🎉 AI SDK + Ollama integration is working!')
  } catch (error) {
    console.error('❌ Connection failed:', error instanceof Error ? error.message : error)
    console.log('\n💡 Make sure Ollama is running:')
    console.log('   - Ollama Desktop App is open, OR')
    console.log('   - Run `ollama serve` in another terminal')
  }
}

testOllama()