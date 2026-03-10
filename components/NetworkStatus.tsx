'use client'

import { useEffect, useState } from 'react'

export default function NetworkStatus() {
  const [online, setOnline] = useState(true)

  useEffect(() => {
    const syncStatus = () => setOnline(navigator.onLine)

    syncStatus()
    window.addEventListener('online', syncStatus)
    window.addEventListener('offline', syncStatus)

    return () => {
      window.removeEventListener('online', syncStatus)
      window.removeEventListener('offline', syncStatus)
    }
  }, [])

  return (
    <div
      className={`px-3 py-2 rounded-lg text-sm font-medium ${
        online ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
      }`}
    >
      {online ? 'En linea' : 'Sin conexion'}
    </div>
  )
}
