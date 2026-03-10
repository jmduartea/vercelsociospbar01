import { ColumnMapping, ColumnMappingCuotas } from '@/types'

export const DEFAULT_COLUMN_MAPPING: ColumnMapping = {
  numsocio: 'numsocio',
  nomsocio: 'nomsocio',
  apellido1: 'apellido1',
  apellido2: 'apellido2',
  direccion: 'direccion',
  cp: 'cp',
  // localidad: 'localidad', // Removed as requested
  provincia: 'provincia',
  numcuenta: 'numcuenta',
  numcuentant: 'numcuentant',
  tipodomiciliacion: 'tipodomiciliacion',
  telefono: 'telefono',
  email: 'email',
  observaciones: 'observaciones',
  tipovia: 'tipovia',
  fechaNacimiento: 'fechaNacimiento',
  fechaAlta: 'fechaAlta',
  menor: 'menor',
  fechaBaja: 'fechaBaja'
}

export const DEFAULT_COLUMN_MAPPING_CUOTAS: ColumnMappingCuotas = {
  Idabono: 'Idabono',
  numsocio: 'numsocio',
  anoabono: 'anoabono',
  fechaabono: 'fechaabono',
  cuantia: 'cuantia',
  incidencia: 'incidencia',
  Observaciones: 'Observaciones'
}

export const DEFAULT_CONFIG = {
  oneDrive: {
    sociosFile: process.env.NEXT_PUBLIC_SOCIOS_FILE || 'Socios.xlsx',
    cuotasFile: process.env.NEXT_PUBLIC_CUOTAS_FILE || 'abonoCuotas.xlsx'
  },
  github: {
    // base url should point to raw.githubusercontent.com/<user>/<repo>/<branch>/data
    baseUrl: process.env.NEXT_PUBLIC_GITHUB_BASE_URL || ''
  },
  azure: {
    clientId: process.env.NEXT_PUBLIC_AZURE_CLIENT_ID || '',
    tenantId: process.env.NEXT_PUBLIC_AZURE_TENANT_ID || '',
    redirectUri: process.env.NEXT_PUBLIC_REDIRECT_URI || 'http://localhost:3000/auth/callback'
  },
  columnMapping: DEFAULT_COLUMN_MAPPING,
  columnMappingCuotas: DEFAULT_COLUMN_MAPPING_CUOTAS
}

export function getStoredConfig() {
  if (typeof window === 'undefined') return DEFAULT_CONFIG
  
  const stored = localStorage.getItem('app_config')
  if (!stored) return DEFAULT_CONFIG
  
  try {
    return JSON.parse(stored)
  } catch {
    return DEFAULT_CONFIG
  }
}

// Note: config type is inferred from DEFAULT_CONFIG; no explicit type exported

export function saveConfig(config: typeof DEFAULT_CONFIG) {
  if (typeof window === 'undefined') return
  localStorage.setItem('app_config', JSON.stringify(config))
}
