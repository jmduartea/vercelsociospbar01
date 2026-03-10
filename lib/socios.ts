import { SocioConCuotas } from '@/types'
import { MOCK_DATA } from './mock-data'

export async function getSocios(): Promise<SocioConCuotas[]> {
  // En producción, esto llamaría a Microsoft Graph API
  // Por ahora retornamos datos mock
  return Promise.resolve(MOCK_DATA)
}

export async function searchSocios(query: string, data?: SocioConCuotas[]): Promise<SocioConCuotas[]> {
  const allSocios = data || await getSocios()
  const lowerQuery = query.toLowerCase()

  return allSocios.filter(item => {
    const { socio } = item
    const nombreCompleto = `${socio.nomsocio} ${socio.apellido1} ${socio.apellido2 || ''}`.toLowerCase()
    return (
      nombreCompleto.includes(lowerQuery) ||
      socio.numsocio.toLowerCase().includes(lowerQuery) ||
      socio.email?.toLowerCase().includes(lowerQuery) ||
      socio.localidad?.toLowerCase().includes(lowerQuery)
    )
  })
}

export async function getSocioById(id: string): Promise<SocioConCuotas | null> {
  const allSocios = await getSocios()
  return allSocios.find(item => item.socio.numsocio === id) || null
}
