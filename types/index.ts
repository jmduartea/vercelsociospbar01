export type Socio = {
  numsocio: string
  nomsocio: string
  apellido1: string
  // apellido2?: string // Removed as requested
  direccion?: string
  cp?: string
  // localidad?: string // Removed as requested
  provincia?: string
  numcuenta?: string
  numcuentant?: string
  tipodomiciliacion?: string
  telefono?: string
  email?: string
  observaciones?: string
  tipovia?: string
  fechaNacimiento?: string
  fechaAlta: string
  menor?: string
  fechaBaja?: string
}

export type Cuota = {
  Idabono: string
  numsocio: string
  anoabono: string
  fechaabono: string
  cuantia: number
  incidencia?: string
  Observaciones?: string
}

export type SocioConCuotas = {
  socio: Socio
  cuotas: Cuota[]
  totalCuotas: number
  totalPagado: number
}

export type ColumnMapping = {
  numsocio: string
  nomsocio: string
  apellido1: string
  // apellido2?: string // Removed as requested
  direccion?: string
  cp?: string
  // localidad?: string // Removed as requested
  provincia?: string
  numcuenta?: string
  numcuentant?: string
  tipodomiciliacion?: string
  telefono?: string
  email?: string
  observaciones?: string
  tipovia?: string
  fechaNacimiento?: string
  fechaAlta: string
  menor?: string
  fechaBaja?: string
}

export type ColumnMappingCuotas = {
  Idabono: string
  numsocio: string
  anoabono: string
  fechaabono: string
  cuantia: string
  incidencia?: string
  Observaciones?: string
}

export type SyncStatus = 'idle' | 'loading' | 'success' | 'error'

export type SyncError = {
  message: string
  code?: string
  timestamp: Date
}

export type SyncResult = {
  status: SyncStatus
  data?: SocioConCuotas[]
  error?: SyncError
  message?: string
  timestamp: Date
}

export type AuthSession = {
  accessToken: string
  expiresAt: Date
  user?: {
    id: string
    email: string
    name: string
  }
}
