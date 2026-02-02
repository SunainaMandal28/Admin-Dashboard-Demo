// export const authConfig = {
//   pages: {
//     signIn: "/login",
//   },
//   callbacks: {
//    authorized({ auth, request }) {
//   const isLoggedIn = !!auth?.user;
//   const isOnDashboard =
//     request.nextUrl.pathname.startsWith("/dashboard");

//   if (isOnDashboard) {
//     return isLoggedIn;
//   }

//   if (isLoggedIn) {
//     return Response.redirect(
//       new URL("/dashboard", request.nextUrl)
//     );
//   }

//   return true;
// }

//   },
// };
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { connectToDB } from "@/lib/utils";
import { User } from "@/lib/models";

export const authConfig = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        try {
          await connectToDB();

          const user = await User.findOne({
            username: credentials.username,
          });

          // ❌ USER NOT FOUND
          if (!user) {
            console.log("User not found");
            return null;
          }

          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user.password
          );

          // ❌ WRONG PASSWORD
          if (!isPasswordCorrect) {
            console.log("Wrong password");
            return null;
          }

          // ✅ SUCCESS (MUST return plain object)
          return {
            id: user._id.toString(),
            username: user.username,
            email: user.email,
          };

        } catch (err) {
          console.error("Authorize error:", err);
          return null;
        }
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },
};
