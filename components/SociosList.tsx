'use client'

import { SocioConCuotas } from '@/types'

interface SociosListProps {
  socios: SocioConCuotas[]
  loading: boolean
  onSelectSocio: (socio: SocioConCuotas) => void
}

export default function SociosList({ socios, loading, onSelectSocio }: SociosListProps) {
  if (loading) {
    return <div className="text-center py-8">Cargando...</div>
  }

  if (socios.length === 0) {
    return <div className="text-center py-8 text-gray-500">No se encontraron socios</div>
  }

  return (
    <div>
      {/* Vista Table - Escritorio */}
      <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nº Socio</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Teléfono</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pagos</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Pagado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {socios.map((item) => (
              <tr key={item.socio.numsocio} className="hover:bg-gray-50 cursor-pointer">
                <td className="px-6 py-4 text-gray-900 font-medium">{item.socio.numsocio}</td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{item.socio.nomsocio} {item.socio.apellido1} {item.socio.apellido2 || ''}</div>
                  <div className="text-sm text-gray-500">{item.socio.email}</div>
                </td>
                <td className="px-6 py-4 text-gray-900">{item.socio.telefono || '-'}</td>
                <td className="px-6 py-4 text-gray-900">{item.totalCuotas}</td>
                <td className="px-6 py-4 text-gray-900 font-medium text-green-600">€{item.totalPagado.toFixed(2)}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onSelectSocio(item)}
                    className="text-blue-500 hover:text-blue-700 text-sm font-medium"
                  >
                    Ver →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Vista Cards - Móvil */}
      <div className="md:hidden space-y-4">
        {socios.map((item) => (
          <div
            key={item.socio.numsocio}
            onClick={() => onSelectSocio(item)}
            className="bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="font-medium text-gray-900">{item.socio.nomsocio} {item.socio.apellido1} {item.socio.apellido2 || ''}</div>
                <div className="text-sm text-gray-500">Nº: {item.socio.numsocio}</div>
              </div>
              <div className="text-right">
                <div className="font-medium text-green-600">€{item.totalPagado.toFixed(2)}</div>
                <div className="text-sm text-gray-500">{item.totalCuotas} pagos</div>
              </div>
            </div>
            {item.socio.telefono && (
              <div className="text-sm text-gray-500 mb-1">{item.socio.telefono}</div>
            )}
            {item.socio.email && (
              <div className="text-sm text-gray-500">{item.socio.email}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
