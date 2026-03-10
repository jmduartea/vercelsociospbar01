import { NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'

type RouteContext = {
  params: {
    fileName: string
  }
}

export async function GET(_: Request, { params }: RouteContext) {
  const safeFileName = path.basename(params.fileName)
  const filePath = path.join(process.cwd(), 'data', safeFileName)

  try {
    const fileBuffer = await readFile(filePath)

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Cache-Control': 'no-store'
      }
    })
  } catch {
    return NextResponse.json(
      { error: `No se encontró el archivo ${safeFileName} en la carpeta data` },
      { status: 404 }
    )
  }
}
