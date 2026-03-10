import * as XLSX from 'xlsx'
import { Socio, Cuota, ColumnMapping, ColumnMappingCuotas } from '@/types'
import { SocioSchema, CuotaSchema } from '@/schemas'
import { DEFAULT_COLUMN_MAPPING, DEFAULT_COLUMN_MAPPING_CUOTAS } from '@/lib/config'
import { normalizeDateValue } from '@/lib/date'

export class ExcelService {
  static parseSocios(buffer: ArrayBuffer, mapping: ColumnMapping = DEFAULT_COLUMN_MAPPING): Socio[] {
    try {
      const workbook = XLSX.read(buffer, { type: 'array' })
      const worksheet = workbook.Sheets[workbook.SheetNames[0]]
      const data = XLSX.utils.sheet_to_json(worksheet) as any[]
      
      return data.map(row => SocioSchema.parse({
        numsocio: row[mapping.numsocio],
        nomsocio: row[mapping.nomsocio],
        apellido1: row[mapping.apellido1],
        apellido2: mapping.apellido2 ? row[mapping.apellido2] : undefined,
        direccion: mapping.direccion ? row[mapping.direccion] : undefined,
        cp: mapping.cp ? row[mapping.cp] : undefined,
        // localidad: mapping.localidad ? row[mapping.localidad] : undefined, // Removed as requested
        provincia: mapping.provincia ? row[mapping.provincia] : undefined,
        numcuenta: mapping.numcuenta ? row[mapping.numcuenta] : undefined,
        numcuentant: mapping.numcuentant ? row[mapping.numcuentant] : undefined,
        tipodomiciliacion: mapping.tipodomiciliacion ? row[mapping.tipodomiciliacion] : undefined,
        telefono: mapping.telefono ? row[mapping.telefono] : undefined,
        email: mapping.email ? row[mapping.email] : undefined,
        observaciones: mapping.observaciones ? row[mapping.observaciones] : undefined,
        tipovia: mapping.tipovia ? row[mapping.tipovia] : undefined,
        fechaNacimiento: mapping.fechaNacimiento ? normalizeDateValue(row[mapping.fechaNacimiento]) : undefined,
        fechaAlta: normalizeDateValue(row[mapping.fechaAlta]),
        menor: mapping.menor ? row[mapping.menor] : undefined,
        fechaBaja: mapping.fechaBaja ? normalizeDateValue(row[mapping.fechaBaja]) : undefined
      }))
    } catch (error) {
      console.error('Error parsing socios:', error)
      return []
    }
  }

  static parseCuotas(buffer: ArrayBuffer, mapping: ColumnMappingCuotas = DEFAULT_COLUMN_MAPPING_CUOTAS): Cuota[] {
    try {
      const workbook = XLSX.read(buffer, { type: 'array' })
      const worksheet = workbook.Sheets[workbook.SheetNames[0]]
      const data = XLSX.utils.sheet_to_json(worksheet) as any[]
      
      if (data.length === 0) {
        return []
      }
      
      return data.map((row, idx) => {
        try {
          const cuantiaValue = row[mapping.cuantia]
          const cuantiaNum = typeof cuantiaValue === 'number' ? cuantiaValue : parseFloat(String(cuantiaValue))
          
          return CuotaSchema.parse({
            Idabono: row[mapping.Idabono],
            numsocio: row[mapping.numsocio],
            anoabono: row[mapping.anoabono],
            fechaabono: normalizeDateValue(row[mapping.fechaabono]),
            cuantia: isNaN(cuantiaNum) ? 0 : cuantiaNum,
            incidencia: mapping.incidencia ? row[mapping.incidencia] : undefined,
            Observaciones: mapping.Observaciones ? row[mapping.Observaciones] : undefined
          })
        } catch (rowError) {
          console.error(`Error parsing cuota row ${idx}:`, row, rowError)
          throw rowError
        }
      })
    } catch (error) {
      console.error('Error parsing cuotas:', error)
      return []
    }
  }

  static consolidate(socios: Socio[], cuotas: Cuota[]) {
    return socios.map(socio => {
      // Convert both to numbers for reliable comparison, trimming whitespace
      const socioNum = Number(String(socio.numsocio).trim())
      const socioCuotas = cuotas.filter(c => {
        const cuotaNum = Number(String(c.numsocio).trim())
        return cuotaNum === socioNum
      })
      const totalPagado = socioCuotas.reduce((sum, c) => sum + c.cuantia, 0)

      return {
        socio,
        cuotas: socioCuotas,
        totalCuotas: socioCuotas.length,
        totalPagado
      }
    })
  }
}
