import NextAuth, { DefaultSession, DefaultUser } from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    user: {
      realtoken?: string
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    realtoken?: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    realtoken?: string
  }
}