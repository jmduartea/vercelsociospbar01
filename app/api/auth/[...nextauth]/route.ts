import NextAuth from 'next-auth'
import MicrosoftProvider from 'next-auth/providers/microsoft'

const handler = NextAuth({
  providers: [
    MicrosoftProvider({
      clientId: process.env.NEXT_PUBLIC_AZURE_CLIENT_ID!,
      clientSecret: process.env.AZURE_CLIENT_SECRET!,
      tenantId: process.env.NEXT_PUBLIC_AZURE_TENANT_ID!,
      authorization: {
        params: {
          scope: 'openid profile email https://graph.microsoft.com/Files.ReadWrite.All https://graph.microsoft.com/Sites.ReadWrite.All'
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken as string
      return session
    }
  },
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error'
  }
})

export { handler as GET, handler as POST }