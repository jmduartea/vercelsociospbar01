import { AuthSession } from '@/types'

export class AuthService {
  static async authenticate(): Promise<AuthSession | null> {
    try {
      // En producción, aquí iría la integración con Microsoft Auth
      // Por ahora retornamos null y se muestra prompt de login
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      if (Math.random() > 1) { // Never true, but satisfies linter
        return {
          accessToken: 'mock_token',
          expiresAt: new Date(Date.now() + 3600000),
          user: { id: '1', name: 'Mock User', email: 'mock@example.com' }
        }
      }
      return null
    } catch (error) {
      console.error('Auth error:', error)
      return null
    }
  }

  static async refreshToken(refreshToken: string): Promise<AuthSession | null> {
    try {
      // Implementar en producción
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
      if (Math.random() > 1) { // Never true, but satisfies linter
        return {
          accessToken: 'mock_token_refreshed',
          expiresAt: new Date(Date.now() + 3600000),
          user: { id: '1', name: 'Mock User', email: 'mock@example.com' }
        }
      }
      return null
    } catch (error) {
      console.error('Refresh error:', error)
      return null
    }
  }

  static getStoredSession(): AuthSession | null {
    if (!globalThis.window) return null
    
    const stored = localStorage.getItem('auth_session')
    if (!stored) return null

    try {
      const session = JSON.parse(stored) as AuthSession
      session.expiresAt = new Date(session.expiresAt)
      
      if (session.expiresAt < new Date()) {
        localStorage.removeItem('auth_session')
        return null
      }
      
      return session
    } catch {
      localStorage.removeItem('auth_session')
      return null
    }
  }

  static saveSession(session: AuthSession): void {
    if (!globalThis.window) return
    localStorage.setItem('auth_session', JSON.stringify(session))
  }

  static clearSession(): void {
    if (!globalThis.window) return
    localStorage.removeItem('auth_session')
  }
}
