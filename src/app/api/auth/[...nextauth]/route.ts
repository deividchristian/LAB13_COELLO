import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { users, loginAttempts } from "../../../../lib/db";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID as string,
      clientSecret: process.env.GITHUB_SECRET as string
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Faltan credenciales");
        }

        const email = credentials.email;
        const attempt = loginAttempts[email];

        if (attempt && attempt.lockUntil && attempt.lockUntil > Date.now()) {
          throw new Error("Cuenta bloqueada temporalmente. Intente mas tarde.");
        }

        const user = users.find(u => u.email === email);

        if (!user) {
          recordFailed(email);
          throw new Error("Credenciales invalidas");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);

        if (!isValid) {
          recordFailed(email);
          throw new Error("Credenciales invalidas");
        }

        delete loginAttempts[email];

        return { id: user.id, name: user.name, email: user.email };
      }
    })
  ],
  pages: {
    signIn: '/signIn',
  }
};

function recordFailed(email: string) {
  if (!loginAttempts[email]) {
    loginAttempts[email] = { count: 0, lockUntil: null };
  }
  
  loginAttempts[email].count += 1;
  
  if (loginAttempts[email].count >= 3) {
    loginAttempts[email].lockUntil = Date.now() + 5 * 60 * 1000;
    throw new Error("Cuenta bloqueada por multiples intentos. Intente mas tarde.");
  }
}

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };