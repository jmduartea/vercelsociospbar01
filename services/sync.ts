import { SyncResult, SyncError, ColumnMapping, ColumnMappingCuotas } from '@/types'
import { ExcelService } from './excel'

class SyncServiceError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message)
    this.name = 'SyncServiceError'
  }
}

export class SyncService {
  static async syncFromLocalFiles(
    sociosFileName: string,
    cuotasFileName: string,
    columnMapping: ColumnMapping,
    columnMappingCuotas: ColumnMappingCuotas
  ): Promise<SyncResult> {
    try {
      // Cargar socios.xlsx desde la carpeta local data del proyecto
      const sociosBuffer = await this.loadLocalFile(`/api/files/${encodeURIComponent(sociosFileName)}`)
      if (!sociosBuffer) {
        throw new SyncServiceError('FILE_NOT_FOUND', `No se encontró el archivo: ${sociosFileName}`)
      }

      // Cargar cuotas.xlsx desde la carpeta local data del proyecto
      const cuotasBuffer = await this.loadLocalFile(`/api/files/${encodeURIComponent(cuotasFileName)}`)
      if (!cuotasBuffer) {
        throw new SyncServiceError('FILE_NOT_FOUND', `No se encontró el archivo: ${cuotasFileName}`)
      }

      // Parsear archivos
      const socios = ExcelService.parseSocios(sociosBuffer, columnMapping)
      const cuotas = ExcelService.parseCuotas(cuotasBuffer, columnMappingCuotas)

      if (socios.length === 0) {
        throw new SyncServiceError('PARSE_ERROR', 'No se encontraron socios en el archivo')
      }

      // Consolidar datos
      const data = ExcelService.consolidate(socios, cuotas)

      return {
        status: 'success',
        data,
        timestamp: new Date()
      }
    } catch (error) {
      const syncError: SyncError = {
        message: error instanceof Error ? error.message : 'Error desconocido en la carga de archivos',
        code: error instanceof SyncServiceError ? error.code : 'UNKNOWN_ERROR',
        timestamp: new Date()
      }

      return {
        status: 'error',
        error: syncError,
        timestamp: new Date()
      }
    }
  }

  private static async loadLocalFile(filePath: string): Promise<ArrayBuffer | null> {
    try {
      const response = await fetch(filePath)

      if (!response.ok) {
        if (response.status === 404) {
          return null
        }
        throw new Error(`Error HTTP: ${response.status}`)
      }

      return await response.arrayBuffer()
    } catch (error) {
      throw new SyncServiceError(
        'LOAD_ERROR',
        `Error al cargar archivo: ${filePath}`,
        error
      )
    }
  }

  static async testConnection(accessToken: string): Promise<boolean> {
    try {
      const response = await fetch('https://graph.microsoft.com/v1.0/me', {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  /**
   * Sincroniza usando archivos alojados en GitHub raw URLs. El config debe
   * contener la base (p.ej. "https://raw.githubusercontent.com/user/repo/branch/data").
   */
  static async syncFromGithub(
    baseUrl: string,
    sociosFileName: string,
    cuotasFileName: string,
    columnMapping: ColumnMapping,
    columnMappingCuotas: ColumnMappingCuotas
  ): Promise<SyncResult> {
    // normalize baseUrl by stripping trailing slash if present
    const normalizedBase = baseUrl.replace(/\/+$/, '')

    const sociosUrl = `${normalizedBase}/${sociosFileName}`
    const cuotasUrl = `${normalizedBase}/${cuotasFileName}`

    try {
      const sociosBuffer = await this.loadLocalFile(sociosUrl)
      if (!sociosBuffer) {
        throw new SyncServiceError(
          'FILE_NOT_FOUND',
          `No se encontró el archivo de socios en la URL: ${sociosUrl}`
        )
      }

      const cuotasBuffer = await this.loadLocalFile(cuotasUrl)
      if (!cuotasBuffer) {
        throw new SyncServiceError(
          'FILE_NOT_FOUND',
          `No se encontró el archivo de cuotas en la URL: ${cuotasUrl}`
        )
      }

      const socios = ExcelService.parseSocios(sociosBuffer, columnMapping)
      const cuotas = ExcelService.parseCuotas(cuotasBuffer, columnMappingCuotas)

      if (socios.length === 0) {
        throw new SyncServiceError('PARSE_ERROR', 'No se encontraron socios en el archivo')
      }

      const data = ExcelService.consolidate(socios, cuotas)

      return {
        status: 'success',
        data,
        timestamp: new Date()
      }
    } catch (error) {
      const syncError: SyncError = {
        message: error instanceof Error ? error.message : 'Error desconocido en la sincronización',
        code: error instanceof SyncServiceError ? error.code : 'UNKNOWN_ERROR',
        timestamp: new Date()
      }

      return {
        status: 'error',
        error: syncError,
        timestamp: new Date()
      }
    }
  }
}

export { SyncServiceError }
