import { Eye, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/shared/Button'
import { PageHero } from '@/components/shared/PageHero'
import { useSimulationStorage } from '@/hooks/useSimulationStorage'

export function SimulationHistoryPage() {
  const navigate = useNavigate()
  const { getSimulations, deleteSimulation } = useSimulationStorage()
  const [records, setRecords] = useState(() =>
    getSimulations().sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  )

  const remove = (id: string) => {
    if (!window.confirm('Excluir esta simulação? Esta ação não pode ser desfeita.')) return
    deleteSimulation(id)
    setRecords((current) => current.filter((record) => record.id !== id))
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <PageHero
          title="Histórico de simulações"
          subtitle="Acesse suas análises e acompanhe cada meta."
        />
        <Button variant="primary" icon={Plus} onClick={() => void navigate('/')}>
          Nova simulação
        </Button>
      </div>
      {records.length === 0 ? (
        <div className="bg-card rounded-2xl p-10 text-center shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]">
          <p className="text-muted-foreground mb-4">Você ainda não possui simulações salvas.</p>
          <Button variant="primary" onClick={() => void navigate('/')}>
            Criar primeira simulação
          </Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {records.map((record) => (
            <article
              key={record.id}
              className="bg-card rounded-2xl p-5 shadow-[4px_4px_18px_0px_rgba(0,0,0,0.12)]"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-primary text-xs font-semibold tracking-widest uppercase">
                    Meta
                  </p>
                  <h2 className="mt-1 text-lg font-bold">{record.goalName}</h2>
                </div>
                <p className="text-muted-foreground text-xs">
                  {new Date(record.createdAt).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <dl className="mb-5 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-muted-foreground">Valor</dt>
                  <dd className="font-semibold">R$ {record.goalAmount}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Prazo</dt>
                  <dd className="font-semibold">{record.goalDeadline} meses</dd>
                </div>
              </dl>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  icon={Eye}
                  className="flex-1"
                  onClick={() => void navigate(`/resultado/${record.id}`)}
                >
                  Ver detalhes
                </Button>
                <Button
                  variant="ghost"
                  icon={Trash2}
                  aria-label={`Excluir ${record.goalName}`}
                  className="text-red-500"
                  onClick={() => remove(record.id)}
                />
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
