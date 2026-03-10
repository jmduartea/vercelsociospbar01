import { z } from 'zod'

export const SocioSchema = z.object({
  numsocio: z.coerce.string().min(1),
  nomsocio: z.coerce.string().min(1),
  apellido1: z.coerce.string().min(1),
  apellido2: z.coerce.string().optional(),
  direccion: z.coerce.string().optional(),
  cp: z.coerce.string().optional(),
  // localidad: z.coerce.string().optional(), // Removed as requested
  provincia: z.coerce.string().optional(),
  numcuenta: z.coerce.string().optional(),
  numcuentant: z.coerce.string().optional(),
  tipodomiciliacion: z.coerce.string().optional(),
  telefono: z.coerce.string().optional(),
  email: z.string().email().optional(),
  observaciones: z.coerce.string().optional(),
  tipovia: z.coerce.string().optional(),
  fechaNacimiento: z.coerce.string().optional(),
  fechaAlta: z.coerce.string().optional(),
  menor: z.coerce.string().optional(),
  fechaBaja: z.coerce.string().optional()
})

export const CuotaSchema = z.object({
  Idabono: z.coerce.string().min(1),
  numsocio: z.coerce.string().min(1),
  anoabono: z.coerce.string().min(1),
  fechaabono: z.coerce.string().min(1),
  cuantia: z.coerce.number().min(0),
  incidencia: z.coerce.string().optional(),
  Observaciones: z.coerce.string().optional()
})
