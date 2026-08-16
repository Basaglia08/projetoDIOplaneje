import 'react-loading-skeleton/dist/skeleton.css'

import { useState } from 'react'
import Skeleton from 'react-loading-skeleton'

import { Content } from '@/components/features/Insights/Content'
import { Error as ErrorComponent } from '@/components/features/Insights/Error'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shared/Tabs'
import { useInsight } from '@/hooks/useInsight'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'
import { Chat } from './Chat'

/**
 * AIInsightsCard - Componente que exibe insights financeiros da simulação
 * com suporte a chat com educador financeiro.
 *
 * Funcionalidades:
 * - Exibe análise financeira em abas (Insights e Chat)
 * - Permite conversa com IA sobre a simulação
 * - Mantém histórico de perguntas/respostas
 * - Salva conversas em localStorage
 */
interface AIInsightCardProps {
  simulationId: string
}

export function AIInsightsCard({ simulationId }: AIInsightCardProps) {
  const { insight, isLoading, error, fetchInsight } = useInsight(simulationId)
  const { getFormData } = useSimulationStorage()
  const [activeTab, setActiveTab] = useState<'insights' | 'chat'>('insights')

  const simulation = getFormData(simulationId)

  return (
    <div className="bg-card order-2 flex min-h-150 flex-col rounded-2xl p-6 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.2)] lg:order-1 lg:col-span-2">
      <div className="mb-3 flex items-center gap-1.5">
        <span>✨</span>
        <span className="text-primary text-xs font-semibold tracking-widest uppercase">
          Insight Financeiro Personalizado
        </span>
      </div>

      {isLoading && (
        <div className="flex">
          <Skeleton
            count={10.5}
            baseColor="var(--color-skeleton-base)"
            highlightColor="var(--color-skeleton-highlight)"
            className="mb-3 flex rounded-lg"
            containerClassName="flex-1"
            inline
          />
        </div>
      )}
      {!isLoading && error && (
        <ErrorComponent
          simulationId={simulationId}
          message={error}
          onRetry={() => fetchInsight(simulationId)}
        />
      )}
      {!isLoading && insight && !error && simulation && (
        <Tabs
          value={activeTab}
          onValueChange={(value) => setActiveTab(value as 'insights' | 'chat')}
        >
          <TabsList className="mb-4">
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="chat">💬 Educador</TabsTrigger>
          </TabsList>

          <TabsContent value="insights" className="flex-1">
            <Content insight={insight} />
          </TabsContent>

          <TabsContent value="chat" className="flex flex-1 flex-col">
            <Chat simulationId={simulationId} simulation={simulation} insight={insight} />
          </TabsContent>
        </Tabs>
      )}
    </div>
  )
}
