'use client'

import { useEffect, useState } from 'react'
import { SocioConCuotas, SyncResult } from '@/types'
import { searchSocios } from '@/lib/socios'
import { SyncService } from '@/services/sync'
import { useConfig } from '@/lib/config-context'
import { buildCachedSuccessResult, readCachedSync, writeCachedSync } from '@/lib/sync-cache'
import SociosList from '@/components/SociosList'
import SocioDetail from '@/components/SocioDetail'
import Header from '@/components/Header'
import SyncStatus from '@/components/SyncStatus'

export default function Home() {
  const config = useConfig()
  const [socios, setSocios] = useState<SocioConCuotas[]>([])
  const [filteredSocios, setFilteredSocios] = useState<SocioConCuotas[]>([])
  const [selectedSocio, setSelectedSocio] = useState<SocioConCuotas | null>(null)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [syncResult, setSyncResult] = useState<SyncResult | null>(null)

  useEffect(() => {
    void loadInitialData()
  }, [
    config.githubBaseUrl,
    config.sociosFile,
    config.cuotasFile,
    config.columnMapping,
    config.columnMappingCuotas
  ])

  const runSync = async () => {
    if (config.githubBaseUrl && config.githubBaseUrl.trim() !== '') {
      return SyncService.syncFromGithub(
        config.githubBaseUrl.trim(),
        config.sociosFile,
        config.cuotasFile,
        config.columnMapping,
        config.columnMappingCuotas
      )
    }

    return {
      status: 'error',
      error: {
        code: 'GITHUB_NOT_CONFIGURED',
        message: 'Configura la GitHub base URL para cargar los XLSX al iniciar la aplicacion',
        timestamp: new Date()
      },
      timestamp: new Date()
    } satisfies SyncResult
  }

  const setDataState = (data: SocioConCuotas[]) => {
    setSocios(data)
    setFilteredSocios(data)
    setSelectedSocio((current) => {
      if (!current) {
        return data[0] ?? null
      }

      return data.find((item) => item.socio.numsocio === current.socio.numsocio) ?? data[0] ?? null
    })
  }

  const applySyncResult = (result: SyncResult) => {
    setSyncResult(result)

    if (result.status === 'success' && result.data) {
      writeCachedSync(result.data)
      setDataState(result.data)
      return
    }

    setSocios([])
    setFilteredSocios([])
    setSelectedSocio(null)
  }

  const loadInitialData = async () => {
    setLoading(true)
    setSyncResult({ status: 'loading', timestamp: new Date() })

    const cachedSync = readCachedSync()
    if (cachedSync) {
      const cachedResult = buildCachedSuccessResult(cachedSync)
      setSyncResult(cachedResult)
      setDataState(cachedResult.data || [])
    }

    const result = await runSync()

    if (result.status === 'success') {
      applySyncResult(result)
      setLoading(false)
      return
    }

    if (cachedSync) {
      const fallbackResult = buildCachedSuccessResult(cachedSync, 'GitHub no responde.')
      setSyncResult(fallbackResult)
      setLoading(false)
      return
    }

    applySyncResult(result)
    setLoading(false)
  }

  const handleSync = async () => {
    if (syncing) return

    setSyncing(true)
    setSyncResult({ status: 'loading', timestamp: new Date() })

    const result = await runSync()

    if (result.status === 'success') {
      applySyncResult(result)
      setSyncing(false)
      return
    }

    const cachedSync = readCachedSync()
    if (cachedSync) {
      setSyncResult(buildCachedSuccessResult(cachedSync, 'GitHub no responde.'))
      setSyncing(false)
      return
    }

    applySyncResult(result)
    setSyncing(false)
  }

  const handleSearch = async (term: string) => {
    setSearchTerm(term)
    const trimmedTerm = term.trim()
    if (trimmedTerm === '') {
      setFilteredSocios(socios)
    } else {
      const results = await searchSocios(trimmedTerm, socios)
      setFilteredSocios(results)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onSync={handleSync} syncing={syncing} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <SyncStatus result={syncResult} onDismiss={() => setSyncResult(null)} />

        <div className="mb-6">
          <input
            type="text"
            placeholder="Buscar por nombre, documento o email..."
            value={searchTerm}
            onChange={(e) => void handleSearch(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SociosList
              socios={filteredSocios}
              loading={loading}
              onSelectSocio={setSelectedSocio}
            />
          </div>
          <div>
            {selectedSocio && (
              <SocioDetail socio={selectedSocio} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
