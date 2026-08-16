interface GeminiResponse {
  candidates: {
    content: {
      parts: { text: string }[]
    }
  }[]
}

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL_NAME = 'gemini-3.5-flash'
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${API_KEY}`

const callGeminiAPI = async (prompt: string, expectsJson = false) => {
  if (!API_KEY) {
    throw new Error('A chave da API Gemini não foi configurada.')
  }

  const response = await fetch(GEMINI_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      ...(expectsJson && {
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }),
  })

  if (!response.ok) {
    throw new Error(`Não foi possível gerar a resposta da IA (HTTP ${response.status}).`)
  }

  return (await response.json()) as GeminiResponse
}

export interface InsightData {
  feasibility: {
    status: 'viable' | 'needs_adjustment' | 'unfeasible'
    content: string
  }
  diagnosis: { content: string }
  suggestions: { items: string[] }
  extraIncome: { items: string[] }
  investment: { items: string[] }
  motivation: { content: string }
}

export const getInsight = async (prompt: string) => {
  const response = await callGeminiAPI(prompt, true)
  const text = response.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) {
    throw new Error('A IA não retornou uma resposta válida.')
  }
  return JSON.parse(text.replace(/^```json\s*|\s*```$/g, '')) as InsightData
}

export const askFinancialEducator = async (prompt: string) => {
  const response = await callGeminiAPI(prompt)
  const text = response.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
  if (!text) {
    throw new Error('A IA não retornou uma resposta válida.')
  }
  return text
}
