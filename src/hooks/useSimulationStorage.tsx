import { type SimulationFormData, type SimulationRecord } from '@/data/simulation'

const LOCAL_STORAGE_KEY = 'simulation-data'

export const useSimulationStorage = () => {
  const getSimulations = (): SimulationRecord[] => {
    try {
      const storage = localStorage.getItem(LOCAL_STORAGE_KEY)
      const records = storage ? (JSON.parse(storage) as Partial<SimulationRecord>[]) : []

      return Array.isArray(records)
        ? (records.map((record) => ({
            ...record,
            createdAt: record.createdAt ?? new Date(0).toISOString(),
          })) as SimulationRecord[])
        : []
    } catch {
      return []
    }
  }

  const saveFormData = (formData: SimulationFormData) => {
    const id = crypto.randomUUID()
    const record: SimulationRecord = { ...formData, id, createdAt: new Date().toISOString() }

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([...getSimulations(), record]))

    return id
  }

  const getFormData = (id: string) => {
    return getSimulations().find((record) => record.id === id) || null
  }

  const updateSimulation = (id: string, data: SimulationRecord) => {
    const updated = getSimulations().map((record) => (record.id === id ? { ...data } : record))

    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated))
  }

  const deleteSimulation = (id: string) => {
    localStorage.setItem(
      LOCAL_STORAGE_KEY,
      JSON.stringify(getSimulations().filter((record) => record.id !== id)),
    )
  }

  return { saveFormData, getFormData, getSimulations, updateSimulation, deleteSimulation }
}
