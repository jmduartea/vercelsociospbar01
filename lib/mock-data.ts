// Datos mock para desarrollo y testing
import { SocioConCuotas } from '@/types'

export const MOCK_DATA: SocioConCuotas[] = [
  {
    socio: {
      numsocio: '001',
      nomsocio: 'Juan',
      apellido1: 'Pérez',
      apellido2: 'García',
      direccion: 'Calle Mayor 123',
      cp: '28001',
      localidad: 'Madrid',
      provincia: 'Madrid',
      numcuenta: 'ES12345678901234567890',
      telefono: '600123456',
      email: 'juan@example.com',
      fechaAlta: '2023-01-15',
      fechaNacimiento: '1980-05-10'
    },
    cuotas: [
      { Idabono: 'AB001', numsocio: '001', anoabono: '2024', fechaabono: '2024-01-10', cuantia: 50, Observaciones: 'Pago enero' },
      { Idabono: 'AB002', numsocio: '001', anoabono: '2024', fechaabono: '2024-02-10', cuantia: 50, Observaciones: 'Pago febrero' },
      { Idabono: 'AB003', numsocio: '001', anoabono: '2024', fechaabono: '2024-03-10', cuantia: 50, Observaciones: 'Pago marzo' }
    ],
    totalCuotas: 3,
    totalPagado: 150
  },
  {
    socio: {
      numsocio: '002',
      nomsocio: 'María',
      apellido1: 'López',
      apellido2: 'Martínez',
      direccion: 'Avenida Principal 456',
      cp: '08001',
      localidad: 'Barcelona',
      provincia: 'Barcelona',
      numcuenta: 'ES09876543210987654321',
      telefono: '600987654',
      email: 'maria@example.com',
      fechaAlta: '2023-03-20',
      fechaNacimiento: '1985-08-15'
    },
    cuotas: [
      { Idabono: 'AB004', numsocio: '002', anoabono: '2024', fechaabono: '2024-01-10', cuantia: 50, Observaciones: 'Pago enero' },
      { Idabono: 'AB005', numsocio: '002', anoabono: '2024', fechaabono: '2024-02-10', cuantia: 50, Observaciones: 'Pago febrero' }
    ],
    totalCuotas: 2,
    totalPagado: 100
  }
]