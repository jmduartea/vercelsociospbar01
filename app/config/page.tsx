'use client'

import { useState } from 'react'
import { useConfig } from '@/lib/config-context'
import { ColumnMapping, ColumnMappingCuotas } from '@/types'
import Link from 'next/link'

const EXCEL_COLUMN_SAMPLES = ['idSocio', 'ID Socio', 'id', 'codigo', 'nombre', 'Nombre', 'apellidos', 'Apellidos', 'documento', 'Documento', 'DNI', 'email', 'Email', 'correo', 'telefono', 'Telefono', 'Teléfono', 'fecha', 'fechaAlta']

export default function ConfigPage() {
  const config = useConfig()
  const [sociosMapping, setSociosMapping] = useState<ColumnMapping>(config.columnMapping)
  const [cuotasMapping, setCuotasMapping] = useState<ColumnMappingCuotas>(config.columnMappingCuotas)
  const [sociosFile, setSociosFile] = useState(config.sociosFile)
  const [cuotasFile, setCuotasFile] = useState(config.cuotasFile)
  const [githubBaseUrl, setGithubBaseUrl] = useState(config.githubBaseUrl || '')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    config.updateColumnMapping(sociosMapping)
    config.updateColumnMappingCuotas(cuotasMapping)
    config.updateFileNames(sociosFile, cuotasFile)
    config.updateGithubBaseUrl(githubBaseUrl)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleReset = () => {
    config.resetConfig()
    setSociosMapping(config.columnMapping)
    setCuotasMapping(config.columnMappingCuotas)
    setSociosFile(config.sociosFile)
    setCuotasFile(config.cuotasFile)
    setGithubBaseUrl(config.githubBaseUrl || '')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-blue-500 hover:text-blue-700">← Volver</Link>
          <h1 className="text-2xl font-bold">Configuración</h1>
          <div></div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {saved && (
          <div className="mb-4 p-4 bg-green-100 text-green-800 rounded-lg">
            ✓ Configuración guardada correctamente
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Nombres de Archivos</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Archivo de Socios</label>
              <input
                type="text"
                value={sociosFile}
                onChange={(e) => setSociosFile(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Archivo de Cuotas</label>
              <input
                type="text"
                value={cuotasFile}
                onChange={(e) => setCuotasFile(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">GitHub base URL (raw)</label>
            <input
              type="text"
              placeholder="https://raw.githubusercontent.com/user/repo/branch/data"
              value={githubBaseUrl}
              onChange={(e) => setGithubBaseUrl(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Mapeo de Columnas - Socios</h2>
          <p className="text-sm text-gray-600 mb-4">Define qué columna de tu Excel corresponde a cada campo</p>
          
          <div className="space-y-3">
            {Object.entries(sociosMapping).map(([key, value]) => (
              <div key={key} className="grid md:grid-cols-2 gap-4">
                <label className="text-sm font-medium capitalize">{key}</label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setSociosMapping({ ...sociosMapping, [key]: e.target.value })}
                  placeholder="Nombre de la columna en Excel"
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold mb-4">Mapeo de Columnas - Cuotas</h2>
          <p className="text-sm text-gray-600 mb-4">Define qué columna de tu Excel corresponde a cada campo</p>
          
          <div className="space-y-3">
            {Object.entries(cuotasMapping).map(([key, value]) => (
              <div key={key} className="grid md:grid-cols-2 gap-4">
                <label className="text-sm font-medium capitalize">{key}</label>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setCuotasMapping({ ...cuotasMapping, [key]: e.target.value })}
                  placeholder="Nombre de la columna en Excel"
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 className="font-bold text-blue-900 mb-2">💡 Ejemplos de nombres de columna</h3>
          <p className="text-sm text-blue-800">
            {EXCEL_COLUMN_SAMPLES.join(', ')}
          </p>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium"
          >
            ✓ Guardar Configuración
          </button>
          <button
            onClick={handleReset}
            className="flex-1 px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 font-medium"
          >
            ↻ Restablecer Defecto
          </button>
        </div>
      </main>
    </div>
  )
}
