

import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextauthConfig: NextAuthOptions = {
  providers: [
    Credentials({
      name: "freshCart",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },

      async authorize(credentials) {
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
          body: JSON.stringify({
            email: credentials?.email,
            password: credentials?.password,
          }),
          method: "POST",
          headers: { "Content-Type": "application/json" }
        });

        const userResponse = await res.json();

        if (userResponse.message === "success") {

          return {
            id: userResponse.user.email,
            name: userResponse.user.name,
            email: userResponse.user.email,
            realtoken: userResponse.token,
          };
        }

        return null;
      },
    }),
  ],



  callbacks: {
    jwt(params) {

   if(params.user){
     params.token.realtoken=params.user.realtoken
   }

      console.log("params from jwt", params);

      return params.token

    },

session(params) {
  params.session.user.realtoken = params.token.realtoken;
  return params.session;
},

  },


  pages: {
    signIn: "/login"

  },




};