'use client'

import { SocioConCuotas } from '@/types'
import { formatDisplayDate } from '@/lib/date'

interface SocioDetailProps {
  socio: SocioConCuotas
}

export default function SocioDetail({ socio }: SocioDetailProps) {
  const nombreCompleto = `${socio.socio.nomsocio} ${socio.socio.apellido1} ${socio.socio.apellido2 || ''}`.trim()

  return (
    <div className="bg-white rounded-lg shadow p-6 sticky top-4">
      <h2 className="text-xl font-bold mb-4">Detalle del Socio</h2>

      <div className="space-y-4">
        <div>
          <p className="text-gray-600 text-sm">Número de Socio</p>
          <p className="font-medium">{socio.socio.numsocio}</p>
        </div>

        <div>
          <p className="text-gray-600 text-sm">Nombre</p>
          <p className="font-medium">{nombreCompleto}</p>
        </div>

        {socio.socio.direccion && (
          <div>
            <p className="text-gray-600 text-sm">Dirección</p>
            <p className="font-medium">{socio.socio.direccion}</p>
          </div>
        )}

        {(socio.socio.cp || socio.socio.provincia) && (
          <div>
            <p className="text-gray-600 text-sm">Ubicación</p>
            <p className="font-medium">
              {[socio.socio.cp, socio.socio.provincia].filter(Boolean).join(', ')}
            </p>
          </div>
        )}

        {socio.socio.telefono && (
          <div>
            <p className="text-gray-600 text-sm">Teléfono</p>
            <p className="font-medium">{socio.socio.telefono}</p>
          </div>
        )}

        {socio.socio.email && (
          <div>
            <p className="text-gray-600 text-sm">Email</p>
            <p className="font-medium">{socio.socio.email}</p>
          </div>
        )}

        <div>
          <p className="text-gray-600 text-sm">Fecha de Alta</p>
          <p className="font-medium">{formatDisplayDate(socio.socio.fechaAlta)}</p>
        </div>

        {socio.socio.fechaNacimiento && (
          <div>
            <p className="text-gray-600 text-sm">Fecha de Nacimiento</p>
            <p className="font-medium">{formatDisplayDate(socio.socio.fechaNacimiento)}</p>
          </div>
        )}

        <div className="border-t pt-4">
          <h3 className="font-semibold mb-2">Resumen de Pagos</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm">Total Cuotas</p>
              <p className="font-medium text-lg">{socio.totalCuotas}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Pagado</p>
              <p className="font-medium text-lg text-green-600">{socio.totalPagado}€</p>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <h3 className="font-semibold mb-3">Histórico de Pagos</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {socio.cuotas.length === 0 ? (
              <p className="text-sm text-gray-500">Sin pagos registrados</p>
            ) : (
              socio.cuotas.map((cuota, idx) => (
                <div key={cuota.Idabono || idx} className="bg-gray-50 p-3 rounded text-sm">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium">ID: {cuota.Idabono}</span>
                    <span className="text-green-600 font-medium">€{cuota.cuantia.toFixed(2)}</span>
                  </div>
                  <div className="text-gray-600 text-xs space-y-1">
                    <div>Fecha: {formatDisplayDate(cuota.fechaabono)}</div>
                    <div>Año: {cuota.anoabono}</div>
                    {cuota.Observaciones && <div>Obs: {cuota.Observaciones}</div>}
                    {cuota.incidencia && <div>Incidencia: {cuota.incidencia}</div>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
