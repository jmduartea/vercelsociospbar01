import type { Metadata, Viewport } from 'next'
import { ConfigProvider } from '@/lib/config-context'
import PwaRegistrar from '@/components/PwaRegistrar'
import './globals.css'

export const viewport: Viewport = {
  themeColor: '#3b82f6'
}

export const metadata: Metadata = {
  title: 'Socios y Cuotas PBAR',
  description: 'Gestion de socios y cuotas pagadas',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg'
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'PBAR'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-gray-100">
        <ConfigProvider>
          <PwaRegistrar />
          {children}
        </ConfigProvider>
      </body>
    </html>
  )
}
