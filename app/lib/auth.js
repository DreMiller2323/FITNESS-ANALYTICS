import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import db from "./db";
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          if (!credentials) return null;

          const { email, password } = credentials;

          const [rows] = await db.execute(
            "SELECT user_id, email, password_hash FROM users WHERE email = ?",
            [email]
          );

          const user = rows[0];
          if (!user) return null;

          const isValid = await bcrypt.compare(
            password,
            user.password_hash
          );

          if (!isValid) return null;

          return { id: user.user_id, email: user.email };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],

  pages: {
    signIn: "/dashboard",
    signOut: "/",
    error: "/login?error=1",
  },

  session: { strategy: "jwt",
   maxAge: 60 * 20,

    // refresh token every 24 hours
    updateAge: 60*20,

   },
  jwt: {
    // jwt expires in 7 days too
    maxAge: 60*20,
  },
  callbacks: {
    async jwt({ token, user }) {
    if (user) {
        token.sub = user.id

        // optional custom expiration timestamp
        token.accessTokenExpires =
          Date.now() + 60*20
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub;
         session.accessTokenExpires =
          token.accessTokenExpires
      }
      console.log(session)
      return session;
    },
    
  },
});