'use client'

import { SyncResult } from '@/types'
import type { SyncStatus as SyncStatusType } from '@/types'

interface SyncStatusProps {
  readonly result: SyncResult | null
  readonly onDismiss: () => void
}

export default function SyncStatus({ result, onDismiss }: SyncStatusProps) {
  if (!result) return null

  const getStatusIcon = (status: SyncStatusType) => {
    switch (status) {
      case 'loading':
        return '...'
      case 'success':
        return 'OK'
      case 'error':
        return 'X'
      default:
        return '•'
    }
  }

  const getStatusColor = (status: SyncStatusType) => {
    switch (status) {
      case 'loading':
        return 'bg-blue-50 border-blue-200 text-blue-800'
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800'
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className={`border rounded-lg p-4 mb-4 ${getStatusColor(result.status)}`}>
      <div className="flex justify-between items-start">
        <div className="flex items-start gap-3">
          <span className="text-2xl">{getStatusIcon(result.status)}</span>
          <div>
            {result.status === 'loading' && <p className="font-medium">Sincronizando...</p>}
            {result.status === 'success' && (
              <div>
                <p className="font-medium">Sincronizacion exitosa</p>
                {result.data && <p className="text-sm">{result.data.length} socios cargados</p>}
                {result.message && <p className="text-sm mt-1">{result.message}</p>}
              </div>
            )}
            {result.status === 'error' && (
              <div>
                <p className="font-medium">Error en sincronizacion</p>
                {result.error && (
                  <div className="text-sm mt-1">
                    <p><strong>Codigo:</strong> {result.error.code}</p>
                    <p><strong>Mensaje:</strong> {result.error.message}</p>
                  </div>
                )}
              </div>
            )}
            <p className="text-xs opacity-70 mt-1">
              {new Date(result.timestamp).toLocaleTimeString()}
            </p>
          </div>
        </div>
        {result.status !== 'loading' && (
          <button
            onClick={onDismiss}
            className="text-lg opacity-50 hover:opacity-100"
          >
            x
          </button>
        )}
      </div>
    </div>
  )
}
