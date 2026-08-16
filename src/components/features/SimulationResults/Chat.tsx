import { SendHorizonal } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'

import type { ChatMessage, SimulationRecord } from '@/data/simulation'
import { askFinancialEducator, type InsightData } from '@/services/aiService'
import { Button } from '@/components/shared/Button'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'

interface ChatProps {
  simulationId: string
  simulation: SimulationRecord
  insight: InsightData
}

function buildQuestionPrompt(simulation: SimulationRecord, insight: InsightData, question: string) {
  return `Você é um educador financeiro. Responda em português do Brasil de modo claro, acolhedor e prático. Não dê recomendações de investimento personalizadas nem faça promessas de rentabilidade. Use apenas os dados abaixo e a análise já gerada. Seja conciso (até 3 parágrafos).\n\nSimulação: renda ${simulation.income}; custos fixos ${simulation.expenses}; dívidas ${simulation.debts}; meta ${simulation.goalName} de ${simulation.goalAmount} em ${simulation.goalDeadline} meses.\nAnálise: ${JSON.stringify(insight)}\n\nPergunta do usuário: ${question}`
}

export function Chat({ simulationId, simulation, insight }: ChatProps) {
  const { updateSimulation } = useSimulationStorage()
  const [messages, setMessages] = useState<ChatMessage[]>(simulation.conversation ?? [])
  const [question, setQuestion] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  const submitQuestion = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const content = question.trim()
    if (!content || isLoading) return

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      createdAt: new Date().toISOString(),
    }
    const nextMessages = [...messages, userMessage]
    setMessages(nextMessages)
    setQuestion('')
    setError(null)
    setIsLoading(true)

    try {
      const answer = await askFinancialEducator(buildQuestionPrompt(simulation, insight, content))
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: answer,
        createdAt: new Date().toISOString(),
      }
      const conversation = [...nextMessages, assistantMessage]
      setMessages(conversation)
      updateSimulation(simulationId, { ...simulation, conversation })
    } catch {
      setError('Não foi possível responder agora. Verifique sua conexão e tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <p className="text-muted-foreground mb-4 text-sm">
        Pergunte o que quiser sobre esta simulação.
      </p>
      <div className="bg-background mb-4 flex max-h-80 min-h-40 flex-1 flex-col gap-3 overflow-y-auto rounded-xl p-3">
        {messages.length === 0 && (
          <p className="text-muted-foreground m-auto text-center text-sm">
            Como posso ajudar com sua meta hoje?
          </p>
        )}
        {messages.map((message) => (
          <div key={message.id} className={message.role === 'user' ? 'self-end' : 'self-start'}>
            <p
              className={
                message.role === 'user'
                  ? 'bg-primary text-primary-foreground max-w-md rounded-2xl rounded-br-sm px-3 py-2 text-sm'
                  : 'bg-secondary-button text-foreground max-w-md rounded-2xl rounded-bl-sm px-3 py-2 text-sm whitespace-pre-wrap'
              }
            >
              {message.content}
            </p>
          </div>
        ))}
        {isLoading && (
          <p className="text-muted-foreground text-sm">O educador está preparando a resposta…</p>
        )}
        <div ref={messagesEndRef} />
      </div>
      {error && (
        <p className="mb-3 text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      <form onSubmit={submitQuestion} className="flex gap-2">
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Digite sua pergunta"
          disabled={isLoading}
          className="bg-input ring-primary min-w-0 flex-1 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 disabled:opacity-60"
        />
        <Button
          type="submit"
          variant="primary"
          icon={SendHorizonal}
          aria-label="Enviar pergunta"
          disabled={!question.trim() || isLoading}
        />
      </form>
    </div>
  )
}
