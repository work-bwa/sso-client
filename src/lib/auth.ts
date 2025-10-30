// lib/auth.ts
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { genericOAuth } from "better-auth/plugins";
import { db } from "@/db";
import * as schema from "@/db/schema";

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL!,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  secret: process.env.BETTER_AUTH_SECRET!,
  plugins: [
    genericOAuth({
      config: [
        {
          providerId: "pusat-identitas-bwa",
          clientId: process.env.WEBSITE_A_CLIENT_ID!,
          clientSecret: process.env.WEBSITE_A_CLIENT_SECRET!,
          discoveryUrl: `${process.env.WEBSITE_A_ISSUER}/api/auth/.well-known/openid-configuration`,
          redirectURI: process.env.WEBSITE_A_REDIRECT_URI!,
          scopes: ["openid", "profile", "email"],
          pkce: false,
        },
      ],
    }),
  ],
});
