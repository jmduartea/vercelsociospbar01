# Socios y Cuotas PBAR

Aplicación web responsive para consultar socios y cuotas pagadas a partir de archivos Excel en OneDrive.

## Características

✅ Interfaz responsive (desktop, tablet, móvil)
✅ Autenticación Microsoft (simulada en desarrollo)
✅ Lectura de Excel desde OneDrive
✅ Validación de datos con Zod
✅ Búsqueda de socios
✅ Listado principal responsive
✅ Vista detalle del socio con cuotas
✅ Tabla en escritorio y tarjetas en móvil
✅ Botón de sincronización desde OneDrive
✅ Manejo de errores de sincronización
✅ Configuración de mapeo de columnas
✅ PWA instalable para Windows, Android, macOS, iPhone y iPad
✅ Código modular y mantenible

## Stack

- **Framework**: Next.js 14
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Validación**: Zod
- **Excel**: SheetJS
- **API**: Microsoft Graph
- **Autenticación**: Microsoft OAuth

## Instalación

```bash
cd sociosPBAR01
npm install
```

## Configuración

### .env.local

```env
NEXT_PUBLIC_SOCIOS_FILE=Socios.xlsx
NEXT_PUBLIC_CUOTAS_FILE=abonoCuotas.xlsx
NEXT_PUBLIC_GITHUB_BASE_URL=https://raw.githubusercontent.com/jmduartea/SociosPBAR/main/data
# Si usas sincronización OneDrive/Azure, rellena los valores siguientes:
NEXT_PUBLIC_AZURE_CLIENT_ID=your_client_id
NEXT_PUBLIC_AZURE_TENANT_ID=your_tenant_id
NEXT_PUBLIC_REDIRECT_URI=http://localhost:3000/auth/callback
```

> **Alternativa GitHub (sin Azure)**
> - Sube `Socios.xlsx` y `abonoCuotas.xlsx` a un repo público
> - Ve a la página de configuración (`/config`) y establece
>   `GitHub base URL` a algo como
>   `https://raw.githubusercontent.com/jmduartea/SociosPBAR/main/data`
> - La aplicación cargará automáticamente desde GitHub al iniciar.
> - El botón **Sincronizar** volverá a cargar desde esas URLs.
> - Actualizar archivos implica subir nuevas versiones al repo.

### Azure App Registration

1. Ve a [Azure Portal](https://portal.azure.com)
2. Crea una nueva App Registration
3. Configura permisos para Microsoft Graph:
   - Files.Read (para leer archivos)
   - User.Read (para autenticación)
4. Añade la URI de redirección: `http://localhost:3000/auth/callback`

## Uso

```bash
npm run dev
```

Abre http://localhost:3000

### Flujo de Uso

1. **Login**: Haz clic en "Continuar con Microsoft" (simulado)
2. **Configuración**: Ajusta nombres de archivos y mapeo de columnas
3. **Sincronización**: Haz clic en "Sincronizar" para cargar datos desde OneDrive
4. **Búsqueda**: Usa la barra de búsqueda para filtrar socios
5. **Vista Detalle**: Haz clic en un socio para ver sus cuotas

## Estructura de Archivos Excel

### Socios.xlsx
Campos requeridos: `numsocio`, `nomsocio`, `apellido1`, `fechaAlta`

Campos opcionales: `apellido2`, `direccion`, `cp`, `localidad`, `provincia`, `numcuenta`, `numcuentant`, `tipodomiciliacion`, `telefono`, `email`, `observaciones`, `tipovia`, `fechaNacimiento`, `menor`, `fechaBaja`

### abonoCuotas.xlsx
Campos requeridos: `Idabono`, `numsocio`, `anoabono`, `fechaabono`, `cuantia`

Campos opcionales: `incidencia`, `Observaciones`

## Manejo de Errores

La aplicación maneja varios tipos de errores:

- **NO_AUTH**: Usuario no autenticado
- **FILE_NOT_FOUND**: Archivo no encontrado en OneDrive
- **DOWNLOAD_ERROR**: Error al descargar archivo
- **PARSE_ERROR**: Error al procesar Excel
- **UNKNOWN_ERROR**: Error genérico

## Desarrollo

### Añadir Nuevos Campos

1. **Actualizar tipos** en `types/index.ts`:
   - Añadir campo a `Socio` o `Cuota`
   - Actualizar `ColumnMapping` o `ColumnMappingCuotas`

2. **Actualizar esquemas** en `schemas/index.ts`:
   - Añadir validación Zod correspondiente

3. **Actualizar mapeos** en `lib/config.ts`:
   - Añadir campo al `DEFAULT_COLUMN_MAPPING` apropiado

4. **Actualizar servicio Excel** en `services/excel.ts`:
   - Añadir lógica de parseo en `parseSocios` o `parseCuotas`

5. **Actualizar datos mock** en `lib/mock-data.ts`:
   - Añadir ejemplos de datos de prueba

### Personalizar Estilos

Los estilos usan Tailwind CSS. Modifica las clases directamente en los componentes.

## Próximos pasos

1. Implementar autenticación real con Microsoft OAuth
2. Añadir exportación de datos a PDF/Excel
3. Implementar notificaciones push
4. Añadir gráficos de pagos
5. Mejorar UX con animaciones
