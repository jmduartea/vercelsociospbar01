'use client'

import React, { createContext, useContext, useState, useCallback } from 'react'
import { ColumnMapping, ColumnMappingCuotas, AuthSession } from '@/types'
import { DEFAULT_COLUMN_MAPPING, DEFAULT_COLUMN_MAPPING_CUOTAS, getStoredConfig, saveConfig, DEFAULT_CONFIG } from '@/lib/config'
import { AuthService } from '@/services/auth'

type ConfigContextType = {
  columnMapping: ColumnMapping
  columnMappingCuotas: ColumnMappingCuotas
  sociosFile: string
  cuotasFile: string
  githubBaseUrl: string
  updateColumnMapping: (mapping: ColumnMapping) => void
  updateColumnMappingCuotas: (mapping: ColumnMappingCuotas) => void
  updateFileNames: (socios: string, cuotas: string) => void
  updateGithubBaseUrl: (url: string) => void
  resetConfig: () => void
  session: AuthSession | null
  setSession: (session: AuthSession | null) => void
  logout: () => void
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined)

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState(() => getStoredConfig())
  const [session, setSession] = useState<AuthSession | null>(null)

  const updateColumnMapping = useCallback((mapping: ColumnMapping) => {
    setConfig((prev: typeof config) => {
      const updated = { ...prev, columnMapping: mapping }
      saveConfig(updated)
      return updated
    })
  }, [])

  const updateColumnMappingCuotas = useCallback((mapping: ColumnMappingCuotas) => {
    setConfig((prev: typeof config) => {
      const updated = { ...prev, columnMappingCuotas: mapping }
      saveConfig(updated)
      return updated
    })
  }, [])

  const updateFileNames = useCallback((socios: string, cuotas: string) => {
    setConfig((prev: typeof config) => {
      const updated = {
        ...prev,
        oneDrive: { sociosFile: socios, cuotasFile: cuotas }
      }
      saveConfig(updated)
      return updated
    })
  }, [])
  const updateGithubBaseUrl = useCallback((url: string) => {
    setConfig((prev: typeof config) => {
      const updated = { ...prev, github: { baseUrl: url } }
      saveConfig(updated)
      return updated
    })
  }, [])
  const resetConfig = useCallback(() => {
    setConfig(DEFAULT_CONFIG)
    saveConfig(DEFAULT_CONFIG)
  }, [])

  const logout = useCallback(() => {
    AuthService.clearSession()
    setSession(null)
  }, [])

  return (
    <ConfigContext.Provider
      value={{
        columnMapping: config.columnMapping || DEFAULT_COLUMN_MAPPING,
        columnMappingCuotas: config.columnMappingCuotas || DEFAULT_COLUMN_MAPPING_CUOTAS,
        sociosFile: config.oneDrive.sociosFile,
        cuotasFile: config.oneDrive.cuotasFile,
        githubBaseUrl: config.github?.baseUrl || '',
        updateColumnMapping,
        updateColumnMappingCuotas,
        updateFileNames,
        updateGithubBaseUrl,
        resetConfig,
        session,
        setSession,
        logout
      }}
    >
      {children}
    </ConfigContext.Provider>
  )
}

export function useConfig() {
  const context = useContext(ConfigContext)
  if (!context) {
    throw new Error('useConfig must be used within ConfigProvider')
  }
  return context
}
