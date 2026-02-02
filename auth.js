import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { connectToDB } from "@/lib/utils";
import { User } from "@/lib/models";

export const { auth, signIn, signOut } = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { type: "text" },
        password: { type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) return null;

        await connectToDB();

        const user = await User.findOne({ username: credentials.username });
        if (!user) return null;

        const ok = await bcrypt.compare(
          credentials.password,
          user.password
        );
        if (!ok) return null;

        // ✅ MUST be plain object
        return {
          id: user._id.toString(),
          username: user.username,
          img: user.img || null,
        };
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.username = user.username;
        token.img = user.img;
      }
      return token;
    },

    session({ session, token }) {
      session.user.username = token.username;
      session.user.img = token.img;
      return session;
    },
  },
});
