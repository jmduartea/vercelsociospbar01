'use client'

import Link from 'next/link'
import { useConfig } from '@/lib/config-context'
import NetworkStatus from '@/components/NetworkStatus'
import PwaInstallButton from '@/components/PwaInstallButton'

interface HeaderProps {
  onSync: () => void
  syncing?: boolean
}

export default function Header({ onSync, syncing }: HeaderProps) {
  const config = useConfig()

  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Socios y Cuotas PBAR</h1>
            <p className="text-sm text-gray-600">Gestion de socios y cuotas pagadas</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <NetworkStatus />
            <PwaInstallButton />
            <button
              onClick={onSync}
              disabled={syncing}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 font-medium"
            >
              {syncing ? 'Sincronizando...' : 'Sincronizar'}
            </button>
            <Link
              href="/config"
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-medium"
            >
              Configuracion
            </Link>
            {config.session && (
              <button
                onClick={config.logout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
