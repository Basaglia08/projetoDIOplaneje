import { createContext, useContext, type ReactNode } from 'react'

/**
 * Tabs - Componente de abas com sistema de contexto para gerenciar estado.
 *
 * Funcionalidades:
 * - Gerencia múltiplas abas com seleção
 * - Usa contexto React para comunicação entre componentes
 * - Suporte completo a acessibilidade (ARIA)
 */

interface TabsContextType {
  value: string
  onValueChange: (value: string) => void
}

const TabsContext = createContext<TabsContextType | undefined>(undefined)

interface TabsProps {
  value: string
  onValueChange: (value: string) => void
  children: ReactNode
}

export function Tabs({ value, onValueChange, children }: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <div className="flex w-full flex-col">{children}</div>
    </TabsContext.Provider>
  )
}

interface TabsListProps {
  children: ReactNode
  className?: string
}

export function TabsList({ children, className = '' }: TabsListProps) {
  return (
    <div className={`border-muted flex gap-2 border-b ${className}`} role="tablist">
      {children}
    </div>
  )
}

interface TabsTriggerProps {
  value: string
  children: ReactNode
  className?: string
}

export function TabsTrigger({ value, children, className = '' }: TabsTriggerProps) {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('TabsTrigger must be used within Tabs')
  }

  const { value: activeValue, onValueChange } = context
  const isActive = activeValue === value

  return (
    <button
      onClick={() => onValueChange(value)}
      role="tab"
      aria-selected={isActive}
      className={`border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
        isActive
          ? 'text-primary border-primary'
          : 'text-muted-foreground hover:text-foreground border-transparent'
      } ${className}`}
    >
      {children}
    </button>
  )
}

interface TabsContentProps {
  value: string
  children: ReactNode
  className?: string
}

export function TabsContent({ value, children, className = '' }: TabsContentProps) {
  const context = useContext(TabsContext)
  if (!context) {
    throw new Error('TabsContent must be used within Tabs')
  }

  const { value: activeValue } = context

  if (activeValue !== value) {
    return null
  }

  return (
    <div className={`mt-4 ${className}`} role="tabpanel">
      {children}
    </div>
  )
}
